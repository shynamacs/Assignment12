from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
import os
import subprocess

# Create sheila folder if it doesn't exist
base_dir = os.path.dirname(__file__)
sheila_dir = os.path.join(base_dir, 'sheila')
os.makedirs(sheila_dir, exist_ok=True)

output_path = os.path.join(sheila_dir, 'output.pdf')

c = canvas.Canvas(output_path, pagesize=letter)
width, height = letter
margin = 0.75 * inch
x = margin
y = height - margin
line_height = 12

def add_title(title):
    global y
    if y < margin + line_height * 3:
        c.showPage()
        y = height - margin
    c.setFont('Courier-Bold', 12)
    c.drawString(x, y, title)
    y -= line_height * 1.5
    c.setFont('Courier', 10)

def add_line(text):
    global y
    if y < margin + line_height:
        c.showPage()
        c.setFont('Courier', 10)
        y = height - margin
    c.drawString(x, y, text.rstrip('\n'))
    y -= line_height

# Add generate_pdf.py
add_title('FILE: generate_pdf.py')
py_path = os.path.join(base_dir, 'generate_pdf.py')
with open(py_path, 'r', encoding='utf-8') as f:
    for line in f.readlines():
        add_line(line)

add_title('FILE: now.js')
js_path = os.path.join(base_dir, 'now.js')
with open(js_path, 'r', encoding='utf-8') as f:
    for line in f.readlines():
        add_line(line)

# Add terminal output
add_title('TERMINAL OUTPUT: node now.js')
try:
    result = subprocess.run(['node', os.path.join(base_dir, 'now.js')], 
                          capture_output=True, text=True, timeout=10)
    for line in result.stdout.split('\n'):
        if line:
            add_line(line)
except Exception as e:
    add_line(f"Error running command: {str(e)}")

c.save()
print(f'PDF generated: {output_path}')
