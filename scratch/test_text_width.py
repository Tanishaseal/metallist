from PIL import ImageFont, ImageDraw, Image
def test_fonts():
    fonts = [36, 40, 44, 48, 52]
    img = Image.new('RGB', (1000, 1000))
    d = ImageDraw.Draw(img)
    text = "METALLURGIST OF THE YEAR, 1997"
    for s in fonts:
        try:
            font = ImageFont.truetype('arialbd.ttf', s)
            length = d.textlength(text, font=font)
            print(f"Size {s}: {length}px")
        except:
            print(f"Failed size {s}")
test_fonts()
