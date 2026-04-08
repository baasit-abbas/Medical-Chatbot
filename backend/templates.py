import os

files_paths = [
    'requirements.txt',
    'src/__init__.py',
    'src/logger.py',
    'src/helper.py',
    'src/index.py',
    'src/model.py',
    'app.py',
    '.env',
    '.gitignore'
]

for path in files_paths:
    folder_name , file_name = os.path.split(path)
    if folder_name:
        os.makedirs(folder_name,exist_ok=True)
    with open(path,'w') as file:
        pass
