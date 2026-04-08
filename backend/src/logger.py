import logging
from datetime import datetime
import os

folder_name = "logs"

file_name = f"{datetime.now().strftime('%m_%d_%Y_%H_%M_%S')}.log"

folder_path = os.path.join(os.getcwd(),folder_name)

os.makedirs(folder_path,exist_ok=True)

file_path = os.path.join(folder_path,file_name)

logging.basicConfig(
    level=logging.INFO,
    filename=file_path,
    format='[%(asctime)s] - %(name)s - %(lineno)d - %(levelname)s - %(message)s'
)

logger = logging.getLogger()

