// Draws the background of the Wavi.dmg window: `swift background.swift out.tiff`. The TIFF holds the picture at 1x and 2x, so it is sharp on every display. Positions match settings.py.
import AppKit

let size = NSSize(width: 600, height: 400)

func draw() {
    NSColor(srgbRed: 0.945, green: 0.945, blue: 0.945, alpha: 1).setFill()
    NSRect(origin: .zero, size: size).fill()

    // From the app towards Applications, level with the middle of the icons (170 from the top).
    let y = size.height - 170
    let arrow = NSBezierPath()
    arrow.move(to: NSPoint(x: 276, y: y))
    arrow.line(to: NSPoint(x: 324, y: y))
    arrow.move(to: NSPoint(x: 306, y: y + 18))
    arrow.line(to: NSPoint(x: 324, y: y))
    arrow.line(to: NSPoint(x: 306, y: y - 18))
    arrow.lineWidth = 7
    arrow.lineCapStyle = .round
    arrow.lineJoinStyle = .round
    NSColor(srgbRed: 0.675, green: 0.698, blue: 0.729, alpha: 1).setStroke()
    arrow.stroke()
}

func picture(scale: Int) -> NSBitmapImageRep {
    guard
        let picture = NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: Int(size.width) * scale, pixelsHigh: Int(size.height) * scale,
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0
        )?.retagging(with: .sRGB)
    else { fatalError("Could not make a \(scale)x bitmap") }
    // Points, not pixels: this is what makes the larger one the 2x version.
    picture.size = size
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: picture)
    draw()
    NSGraphicsContext.current?.flushGraphics()
    return picture
}

guard CommandLine.arguments.count == 2 else { fatalError("usage: swift background.swift out.tiff") }
let lzw = NSBitmapImageRep.TIFFCompression.lzw.rawValue
guard
    let tiff = NSBitmapImageRep.representationOfImageReps(
        in: [picture(scale: 1), picture(scale: 2)], using: .tiff, properties: [.compressionMethod: lzw])
else { fatalError("Could not write the TIFF") }
try tiff.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
