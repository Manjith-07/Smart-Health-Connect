import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  RTCPeerConnection,
  RTCView,
  mediaDevices,
  RTCIceCandidate,
  RTCSessionDescription,
  MediaStream,
} from 'react-native-webrtc';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { BASE_URL } from '../../api/apiconfig';
import { getCurrentAccessToken, getActorId, getUserId } from '../../utils/refreshWrapper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { sendMessage } from '@react-native-firebase/messaging';

// Use the WebSocket protocol (ws:// or wss:// for secure)
const WEBSOCKET_URL_BASE = BASE_URL.replace(/^http/, 'ws'); 

const VideoCallScreen: React.FC<{ route: any, navigation: any }> = ({ route, navigation }) => {
  const { appointmentId, recipientName, role, patientId } = route.params;
  const doctorId = getActorId();

  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);

  // Use refs for objects that should not trigger re-renders
  const socket = useRef<WebSocket | null>(null);
  const peerConnection = useRef<RTCPeerConnection | null>(null);
  
  // Standard configuration for STUN servers to help with NAT traversal
  const peerConnectionConfig = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
    ],
  };

  const sendLeaveMessage = async () => {
    if (socket.current && socket.current.readyState === WebSocket.OPEN) {
      const data = { 
        type: 'left',
        session_data: {
          session_id: await AsyncStorage.getItem('sessionId') || null,
          appointment_id: appointmentId,
          user_id: getUserId(),
          event_type: 'left'
        }
      }
      socket.current.send(JSON.stringify(data));
      console.log('leave message: ', data);
    }
  };
    
  // This main useEffect handles the WebSocket connection and signaling
  useEffect(() => {
    let isMounted = true;

    const setupSignaling = async () => {
      try {
        const token = getCurrentAccessToken();
        if (!token) {
          throw new Error('Authentication token is not available.');
        }

        // Establish the native WebSocket connection
        const ws = new WebSocket(`${WEBSOCKET_URL_BASE}/signaling/ws/${appointmentId}`);
        console.log('WebSocket URL:', ws.url);
        socket.current = ws;

        ws.onopen = async () => {
          if (!isMounted) return;
          console.log('✅ WebSocket connection opened. Sending auth token...');
          const sessionId = await AsyncStorage.getItem('sessionId') || null;
          ws.send(JSON.stringify({ type: 'auth', token: token, session_data: { appointment_id: appointmentId, 
            user_id: getUserId(), session_id: sessionId, event_type: 'connected' } }));
        };

        ws.onmessage = async (event) => {
          if (!isMounted) return;
          const data = JSON.parse(event.data);
          
          switch (data.type) {
            case 'auth_success':
              console.log('✅ Authentication successful! Setting up media stream...');
              // Auth is good, now we can get camera/mic permissions
              startMediaStream();
              break;
            case 'auth_error':
              throw new Error(`Authentication failed: ${data.message}`);
            case 'user-joined':
              await AsyncStorage.setItem('sessionId', data.sessionId);
              console.log('Another user joined. I am the caller. Creating offer...');
              createOffer();
              break;
            case 'offer':
              console.log('-> Received offer');
              createAnswer(new RTCSessionDescription(data.offer));
              break;
            case 'answer':
              console.log('-> Received answer');
              handleAnswer(new RTCSessionDescription(data.answer));
              break;
            case 'ice-candidate':
              console.log('-> Received ICE candidate');
              handleIceCandidate(new RTCIceCandidate(data.candidate));
              break;
            default:
              console.log('Received unknown message type:', data);
          }
        };

        ws.onerror = (error) => {
          console.error('❌ WebSocket error:', error.message);
          if (isMounted) Alert.alert("Connection Error", "Could not connect to the call server.");
        };

        ws.onclose = () => {
          if (isMounted) console.log('WebSocket connection closed.');
        };

      } catch (error) {
        console.error('❌ Setup failed:', error);
        if (isMounted) Alert.alert("Call Error", error.message);
        if (isMounted) navigation.goBack();
      }
    };

    setupSignaling();

    // The single, most important cleanup function
    // return () => {
    //   isMounted = false;
    //   console.log("Cleaning up VideoCallScreen...");
    //   //sendLeaveMessage();

    //   if (socket.current) {
    //     socket.current.close();
    //   }
    //   if (peerConnection.current) {
    //     peerConnection.current.close();
    //   }
    //   if (localStream) {
    //     localStream.getTracks().forEach(track => track.stop());
    //   }
    // };
  }, [appointmentId]); // Run only once when the screen mounts

  const startMediaStream = async () => {
    if (localStream) return; // Prevent starting stream multiple times
    try {
      const stream = await mediaDevices.getUserMedia({
        audio: true,
        video: { width: 640, height: 480, frameRate: 30 },
      });
      setLocalStream(stream);
      setupPeerConnection(stream);
    } catch (error) {
      console.error('❌ Error accessing media devices:', error);
      Alert.alert("Hardware Error", "Could not access your camera or microphone.");
    }
  };

  const setupPeerConnection = (stream: MediaStream) => {
    peerConnection.current = new RTCPeerConnection(peerConnectionConfig);
    
    stream.getTracks().forEach(track => {
      peerConnection.current?.addTrack(track, stream);
    });

    peerConnection.current.ontrack = event => {
      console.log('✅ Remote stream track received!');
      setRemoteStream(event.streams[0]);
    };

    peerConnection.current.onicecandidate = event => {
      if (event.candidate && socket.current) {
        socket.current.send(
          JSON.stringify({ type: 'ice-candidate', candidate: event.candidate })
        );
      }
    };
    
    peerConnection.current.onconnectionstatechange = () => {
        if(peerConnection.current){
            console.log('Connection state changed:', peerConnection.current.connectionState);
            const state = peerConnection.current.connectionState;
            if (state === 'connected') {
                setIsConnecting(false);
            }
             if (state === 'failed' || state === 'disconnected' || state === 'closed') {
                setIsConnecting(true);
            }
        }
    }
  };

  // --- WebRTC Signaling Functions ---
  const createOffer = async () => {
    if (!peerConnection.current) return;
    try {
      const offer = await peerConnection.current.createOffer();
      await peerConnection.current.setLocalDescription(offer);
      if (socket.current) {
        socket.current.send(JSON.stringify({ type: 'offer', offer: offer }));
      }
    } catch (error) {
      console.error('❌ Error creating offer:', error);
    }
  };

  const createAnswer = async (offer: RTCSessionDescription) => {
    if (!peerConnection.current) return;
    try {
      await peerConnection.current.setRemoteDescription(offer);
      const answer = await peerConnection.current.createAnswer();
      await peerConnection.current.setLocalDescription(answer);
      if (socket.current) {
        socket.current.send(JSON.stringify({ type: 'answer', answer: answer }));
      }
    } catch (error) {
      console.error('❌ Error creating answer:', error);
    }
  };

  const handleAnswer = async (answer: RTCSessionDescription) => {
    if (peerConnection.current?.signalingState !== 'stable') {
      await peerConnection.current?.setRemoteDescription(answer);
    }
  };

  const handleIceCandidate = async (candidate: RTCIceCandidate) => {
    if (peerConnection.current) {
      await peerConnection.current.addIceCandidate(candidate);
    }
  };

  // --- UI Control Functions ---
  const toggleMute = () => {
    
    if (localStream) {
      
      localStream.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;  
        setIsMuted(!track.enabled);
      });
    }
  };

  const toggleCamera = () => {
    if (localStream) {
      localStream.getVideoTracks().forEach(track => {
        track.enabled = !track.enabled;
        setIsCameraOff(!track.enabled);
      });
    }
  };

  const endCall = async () => {
    //isMounted = false;
    console.log("Cleaning up VideoCallScreen...");
    await sendLeaveMessage();

    if (socket.current) {
      socket.current.close();
    }
    if (peerConnection.current) {
      peerConnection.current.close();
    }
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
    }

    await AsyncStorage.removeItem('sessionId');
    // setTimeout(() => {
    //   navigation.goBack();
    // }, 3000);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {remoteStream ? (
        <View style={styles.callContainer}>
          <View style={styles.callHeader}>
            <Text style={styles.callTitle}>Consultation in Progress</Text>
            <Text style={styles.callTime}>00:15:30</Text>
          </View>
          { role === 'doctor' ? (
            <>
              <View style={styles.videoContainer}>
                <View style={styles.videoPlaceholder}>
                    <RTCView 
                      streamURL={remoteStream.toURL()} 
                      style={styles.remoteVideo} 
                      objectFit="cover" 
                    />

                  {/* If you wanted text that's ALWAYS visible on top of the video,
                      you would place it here without a condition. */}
                  {/* <Text style={styles.overlayText}>Patient Video</Text> */}
                </View>
              </View>

                <View style={styles.quickActions}>
                  <TouchableOpacity style={styles.actionButton} onPress={() => {
                    navigation.navigate('MyDocumentsScreen', { actorId: patientId });
                  }}>
                    <MaterialCommunityIcons name="file-document" size={20} color="#5E5CE6" />
                    <Text style={styles.actionText}>View Records</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton} onPress={() => {
                    navigation.navigate('PrescribeMedication', { prescribedBy: doctorId, appointmentId: appointmentId });
                  }}>
                    <MaterialCommunityIcons name="pill" size={20} color="#5E5CE6" />
                    <Text style={styles.actionText}>Prescribe</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton} onPress={() => {
                    navigation.navigate('AddNotes', { appointmentId: appointmentId });
                  }}>
                    <MaterialCommunityIcons name="note-text" size={20} color="#5E5CE6" />
                    <Text style={styles.actionText}>Notes</Text>
                  </TouchableOpacity>
                </View>
            </>
          ) : (
            <RTCView 
              streamURL={remoteStream.toURL()} 
              style={styles.remoteVideo} 
              objectFit="cover" 
            />
          )}
        </View>
      ) : (
        <View style={styles.placeholder}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={styles.placeholderText}>
            {isConnecting ? `Connecting to call...` : `Waiting for ${recipientName || 'the other person'} to join...`}
          </Text>
        </View>
      )}

      {localStream && (
        <RTCView
          streamURL={localStream.toURL()}
          style={styles.localVideo}
          objectFit="cover"
          mirror={true}
        />
      )}

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlButton, isMuted && styles.controlButtonActive]}
          onPress={toggleMute}
        >
          <Icon name={isMuted ? "microphone-off" : "microphone"} size={30} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.endCallButton} onPress={endCall}>
          <Icon name="phone-hangup" size={30} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, isCameraOff && styles.controlButtonActive]}
          onPress={toggleCamera}
        >
          <Icon name={isCameraOff ? "video-off" : "video"} size={30} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  // This is the frame. It's always present and defines the video's shape.
  videoPlaceholder: {
    width: '100%',
    height: 300, // Or whatever size you need
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    // Center the placeholder content (the icon)
    justifyContent: 'center',
    alignItems: 'center',
    // This is CRUCIAL: it establishes the positioning context for its children.
    position: 'relative',
    // This clips the rectangular RTCView to the rounded corners of this container.
    overflow: 'hidden',
  },
  // This makes the video fill its parent ('videoPlaceholder') completely.
  remoteVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: '100%',
    height: '100%',
  },
  videoText: {
    marginTop: 8,
    color: '#6B7280',
    fontSize: 16,
  },
  // Example for text that would always be on top of the video
  overlayText: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  callContainer: {
    flex: 1,
  },
  callHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  callTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  callTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
    gap: 16,
  },
  quickActions: {
    position: 'absolute',
    bottom: 115, // <-- Changed from 24 to 60, moving it up
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
  },
  actionButton: {
    alignItems: 'center',
    padding: 12,
  },
  actionText: {
    fontSize: 12,
    color: '#5E5CE6',
    marginTop: 4,
  },
  container: { 
    flex: 1, 
    backgroundColor: '#000000' 
  },
  localVideo: {
    position: 'absolute',
    top: 40,
    right: 20,
    width: 100,
    height: 150,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    overflow: 'hidden', // Ensures the border radius is applied to the video
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1C1E26',
  },
  placeholderText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 18,
    marginTop: 20,
    textAlign: 'center',
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  controlButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonActive: {
    backgroundColor: '#5E5CE6', // Primary color when active/off
  },
  endCallButton: {
    backgroundColor: '#E63946', // Red for ending the call
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default VideoCallScreen;