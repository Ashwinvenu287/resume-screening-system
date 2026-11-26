import pdfplumber
from docx import Document
import os


def extract_text_pdf(file_path: str)->str:
    text=""

    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            page_text= page.extract_text()
            if page_text:
                text= text+page_text + "\n"

    return text

def extract_text_docx(file_path: str) -> str:
    doc = Document(file_path)
    text = []

    for para in doc.paragraphs:
        text.append(para.text)

    return "\n".join(text)

def load_document(file_path: str) -> str:
    ext = os.path.splitext(file_path)[1].lower()

    if ext == ".pdf":
        return extract_text_pdf(file_path)
    elif ext in [".docx", ".doc"]:
        return extract_text_docx(file_path)
    else:
        raise ValueError("Unsupported file format")
