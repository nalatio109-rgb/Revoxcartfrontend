from PIL import Image, ImageFilter, ImageDraw
import numpy as np

img = Image.open('public/images/hero/revox-hero-cockpit.jpg')
w, h = img.size

# The text region is roughly x: [0, 480], y: [70, 520]
# We can create a clean background by applying a dark radial/linear gradient on the left
# while keeping the right side (the actual cockpit photo) 100% untouched.

result = img.copy()

# Create a smooth black/dark mask for the left side
mask = Image.new('L', (w, h), 0)
draw = ImageDraw.Draw(mask)

# Paint a smooth gradient mask over the left text area
for x in range(w):
    if x < 260:
        alpha = 255
    elif x < 520:
        # cosine ease out from 255 to 0
        t = (x - 260) / (520 - 260)
        alpha = int(255 * (1 + np.cos(np.pi * t)) / 2)
    else:
        alpha = 0
    draw.line([(x, 0), (x, h)], fill=alpha)

# Create a dark base matching the car cabin's dark shadow tone: #090a0d (RGB: 9, 10, 13)
dark_base = Image.new('RGB', (w, h), (9, 10, 13))

# Composite dark base on the left using the mask
clean_bg = Image.composite(dark_base, result, mask)

clean_bg.save('public/images/hero/revox-cockpit-clean.jpg', 'JPEG', quality=95)
print("Saved clean background image: public/images/hero/revox-cockpit-clean.jpg")

