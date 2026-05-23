import base64

# Use raw string or forward slashes to avoid unicode errors
image_path = r"C:\Users\Daniel\Desktop\SmartHealthConnect_backend\microservices\core_service\app\utils\sample_image.jpg"
output_txt_path = r"C:\Users\Daniel\Desktop\SmartHealthConnect_backend\microservices\core_service\app\utils\image_base64.txt"

# Read image and encode to base64
with open(image_path, "rb") as image_file:
    encoded_string = base64.b64encode(image_file.read()).decode("utf-8")

# Write the base64 string to a text file
with open(output_txt_path, "w") as text_file:
    text_file.write(encoded_string)

print(f"Base64 string written to: {output_txt_path}")
