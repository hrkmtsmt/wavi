import SwiftUI

/// Shape of a glass surface.
enum GlassShape {
    /// A 32pt control: button, tab, chip (`radius-8`).
    case control
    /// A 32pt control inside a bar or track, concentric with the bar's corners, and chips (`radius-12`).
    case nested
    /// A 40pt square button, the same height as the bars beside it (`radius-16`).
    case squareButton
    /// A bar or track that holds controls (`radius-16`).
    case container
    /// A panel (`radius-24`).
    case panel

    var shape: AnyShape {
        AnyShape(RoundedRectangle(cornerRadius: radius, style: .continuous))
    }

    var radius: CGFloat {
        switch self {
        case .control: Radius.r8
        case .nested: Radius.r12
        case .squareButton, .container: Radius.r16
        case .panel: Radius.r24
        }
    }
}

/// The base of every glass face in Wavi: a shape times a density. Other components never draw glass themselves; they go through this.
///
/// Uses the system Liquid Glass (`glassEffect`). Density differences are approximated with tint only; mockup opacities are not copied.
struct GlassSurface: ViewModifier {
    let level: GlassLevel
    let shape: GlassShape
    var isInteractive = false

    func body(content: Content) -> some View {
        content.glassEffect(glass, in: shape.shape)
    }

    private var glass: Glass {
        let base: Glass
        switch level {
        case .track: base = .regular
        case .bar: base = .regular.tint(Palette.paper.opacity(0.32))
        case .panel: base = .regular.tint(Palette.paper.opacity(0.56))
        case .ink: base = .regular.tint(Palette.buttonGlass)
        }
        return base.interactive(isInteractive)
    }
}

extension View {
    func glassSurface(_ level: GlassLevel, shape: GlassShape = .control, interactive: Bool = false) -> some View {
        modifier(GlassSurface(level: level, shape: shape, isInteractive: interactive))
    }
}
