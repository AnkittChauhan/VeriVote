import face_recognition
import os
import cv2
import numpy as np

base_dir = os.path.dirname(os.path.abspath(__file__))
path = os.path.abspath(os.path.join(base_dir, "..", "Faces"))
print(f"Path: {path}")

classNames = []
encoded_face_train = []

if not os.path.exists(path):
    print(f"Directory {path} does not exist.")
else:
    valid_extensions = ('.jpg', '.jpeg', '.png', '.webp')
    
    for file in sorted(os.listdir(path)):
        # Ignore hidden files, temporary files, and non-image files
        if file.startswith('.') or file.lower() == 'temp.jpg':
            continue
        
        file_path = os.path.join(path, file)
        if not os.path.isfile(file_path):
            continue
        
        ext = os.path.splitext(file)[1].lower()
        if ext not in valid_extensions:
            continue
        
        img = cv2.imread(file_path)
        if img is None:
            print(f"Failed to load image: {file_path}")
            continue
        
        username = os.path.splitext(file)[0]
        try:
            print(f"Processing image for '{username}' (shape: {img.shape})")
            
            # Resize large images for performance and stability
            if img.shape[0] > 1000 or img.shape[1] > 1000:
                scale = 1000 / max(img.shape[0], img.shape[1])
                img = cv2.resize(img, (int(img.shape[1] * scale), int(img.shape[0] * scale)))
            
            img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
            encodings = face_recognition.face_encodings(img_rgb)
            
            if encodings:
                encoded_face_train.append(encodings[0])
                classNames.append(username)
                print(f"Encoded face for: {username}")
            else:
                print(f"No faces found in image for: {username}")
        except Exception as e:
            print(f"Error processing image for {username}: {e}")

    print(f"Class names ({len(classNames)}): {classNames}")
    print(f"Number of faces encoded: {len(encoded_face_train)}")
