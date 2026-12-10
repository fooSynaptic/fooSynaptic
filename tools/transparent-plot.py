"""Remove an opaque white chart background while preserving the original ink."""
import sys
from io import BytesIO

from PIL import Image, ImageChops, ImageOps


def remove_white_matte(image):
    red, green, blue, source_alpha = image.convert("RGBA").split()
    white = ImageChops.darker(ImageChops.darker(red, green), blue)
    alpha = ImageOps.invert(white)
    # Subtracting the common white contribution leaves premultiplied RGB.
    ink = [ImageChops.subtract(channel, white) for channel in (red, green, blue)]
    result = Image.merge("RGBa", (*ink, alpha)).convert("RGBA")
    result.putalpha(ImageChops.multiply(alpha, source_alpha))
    return result


if __name__ == "__main__":
    with Image.open(BytesIO(sys.stdin.buffer.read())) as image:
        remove_white_matte(image).save(sys.stdout.buffer, format="PNG")
