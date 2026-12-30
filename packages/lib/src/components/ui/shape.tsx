import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

/*
 * The corners below are the definitions in Google's Compose library, in a square of 1 by 1. The
 * browser gets each shape as a polygon with the same number of points, because that is what CSS
 * can morph, at any size.
 */

type Point = [x: number, y: number]

/** `smoothing`, from 0 to 1, makes the sides bend gradually into the round part. */
type Corner = [x: number, y: number, radius?: number, smoothing?: number]

type ShapeDefinition = {
  corners: Corner[]
  /** Makes the shape less high, after its corners are round. */
  scaleY?: number
  /** In radians, after `scaleY`. */
  rotate?: number
}

const CENTER = 0.5
const FULL_TURN = 2 * Math.PI

/** Places `count` copies of the corners around the center. */
function repeat(count: number, corners: Corner[]) {
  return Array.from({ length: count }, (_, copy) => {
    const cos = Math.cos((copy * FULL_TURN) / count)
    const sin = Math.sin((copy * FULL_TURN) / count)
    return corners.map(([x, y, radius, smoothing]): Corner => {
      const dx = x - CENTER
      const dy = y - CENTER
      return [
        CENTER + dx * cos - dy * sin,
        CENTER + dx * sin + dy * cos,
        radius,
        smoothing,
      ]
    })
  }).flat()
}

/** Like `repeat`, for a half that is mirrored first. It starts on a line of symmetry. */
function mirror(count: number, half: Corner[]) {
  const [startX, startY] = half[0]!
  const axis =
    Math.atan2(startY - CENTER, startX - CENTER) + FULL_TURN / count / 2
  const cos = Math.cos(2 * axis)
  const sin = Math.sin(2 * axis)
  const otherHalf = half
    .slice(1)
    .reverse()
    .map(([x, y, radius, smoothing]): Corner => {
      const dx = x - CENTER
      const dy = y - CENTER
      return [
        CENTER + dx * cos + dy * sin,
        CENTER + dx * sin - dy * cos,
        radius,
        smoothing,
      ]
    })
  return repeat(count, [...half, ...otherHalf])
}

/** A star with its first tip at the top. The radii are relative to that of the tips. */
function star(tips: number, innerRadius: number, radius: number) {
  const angle = Math.PI / tips
  return repeat(tips, [
    [CENTER, CENTER - 1, radius],
    [
      CENTER + innerRadius * Math.sin(angle),
      CENTER - innerRadius * Math.cos(angle),
      radius,
    ],
  ])
}

const circle = repeat(8, [[0.5, 0, 1]])

const shapes = {
  circle: { corners: circle },
  square: { corners: repeat(4, [[1, 1, 0.3]]) },
  slanted: {
    corners: repeat(2, [
      [0.926, 0.97, 0.189, 0.811],
      [-0.021, 0.967, 0.187, 0.057],
    ]),
  },
  arch: {
    corners: [
      [0, 0, 0.71],
      [1, 0, 0.71],
      [1, 1, 0.141],
      [0, 1, 0.141],
    ],
  },
  semicircle: {
    corners: [
      [0, 0, 1],
      [1.6, 0, 1],
      [1.6, 1, 0.2],
      [0, 1, 0.2],
    ],
  },
  oval: { corners: circle, scaleY: 0.64, rotate: -Math.PI / 4 },
  pill: {
    corners: mirror(2, [
      [0.961, 0.039, 0.426],
      [1.001, 0.428],
      [1, 0.609, 1],
    ]),
  },
  triangle: { corners: repeat(3, [[0.5, -0.5, 0.2]]) },
  arrow: {
    corners: [
      [0.5, 0.892, 0.313],
      [-0.216, 1.05, 0.207],
      [0.499, -0.16, 0.215, 1],
      [1.225, 1.06, 0.211],
    ],
  },
  fan: {
    corners: [
      [1.004, 1, 0.148, 0.417],
      [0, 1, 0.151],
      [0, -0.003, 0.148],
      [0.978, 0.02, 0.803],
    ],
  },
  diamond: {
    corners: repeat(2, [
      [0.5, 1.096, 0.151, 0.524],
      [0.04, 0.5, 0.159],
    ]),
  },
  clamshell: {
    corners: repeat(2, [
      [0.171, 0.841, 0.159],
      [-0.02, 0.5, 0.14],
      [0.17, 0.159, 0.159],
    ]),
  },
  pentagon: {
    corners: mirror(1, [
      [0.5, -0.009, 0.172],
      [1.03, 0.365, 0.164],
      [0.828, 0.97, 0.169],
    ]),
  },
  gem: {
    corners: mirror(1, [
      [0.499, 1.023, 0.241, 0.778],
      [-0.005, 0.792, 0.208],
      [0.073, 0.258, 0.228],
      [0.433, 0, 0.491],
    ]),
  },
  "very-sunny": {
    corners: repeat(8, [
      [0.5, 1.08, 0.085],
      [0.358, 0.843, 0.085],
    ]),
  },
  sunny: { corners: star(8, 0.8, 0.15) },
  "cookie-4": {
    corners: repeat(4, [
      [1.237, 1.236, 0.258],
      [0.5, 0.918, 0.233],
    ]),
  },
  "cookie-6": {
    corners: repeat(6, [
      [0.723, 0.884, 0.394],
      [0.5, 1.099, 0.398],
    ]),
  },
  "cookie-7": { corners: star(7, 0.75, 0.5) },
  "cookie-9": { corners: star(9, 0.8, 0.5) },
  "cookie-12": { corners: star(12, 0.8, 0.5) },
  "clover-4": {
    corners: mirror(4, [
      [0.5, 0.074],
      [0.725, -0.099, 0.476],
    ]),
  },
  "clover-8": {
    corners: repeat(8, [
      [0.5, 0.036],
      [0.758, -0.101, 0.209],
    ]),
  },
  burst: {
    corners: repeat(12, [
      [0.5, -0.006, 0.006],
      [0.592, 0.158, 0.006],
    ]),
  },
  "soft-burst": {
    corners: repeat(10, [
      [0.193, 0.277, 0.053],
      [0.176, 0.055, 0.053],
    ]),
  },
  boom: {
    corners: repeat(15, [
      [0.457, 0.296, 0.007],
      [0.5, -0.051, 0.007],
    ]),
  },
  "soft-boom": {
    corners: mirror(16, [
      [0.733, 0.454],
      [0.839, 0.437, 0.532],
      [0.949, 0.449, 0.439, 1],
      [0.998, 0.478, 0.174],
    ]),
  },
  flower: {
    corners: mirror(8, [
      [0.37, 0.187],
      [0.416, 0.049, 0.381],
      [0.479, 0.001, 0.095],
    ]),
  },
  puffy: {
    corners: mirror(2, [
      [0.5, 0.053],
      [0.545, -0.04, 0.405],
      [0.67, -0.035, 0.426],
      [0.717, 0.066, 0.574],
      [0.722, 0.128],
      [0.777, 0.002, 0.36],
      [0.914, 0.149, 0.66],
      [0.926, 0.289, 0.66],
      [0.881, 0.346],
      [0.94, 0.344, 0.126],
      [1.003, 0.437, 0.255],
    ]),
    scaleY: 0.742,
  },
  "puffy-diamond": {
    corners: mirror(4, [
      [0.87, 0.13, 0.146],
      [0.818, 0.357],
      [1, 0.332, 0.853],
    ]),
  },
  ghostish: {
    corners: mirror(1, [
      [0.5, 0, 1],
      [1, 0, 1],
      [1, 1.14, 0.254, 0.106],
      [0.575, 0.906, 0.253],
    ]),
  },
  "pixel-circle": {
    corners: mirror(2, [
      [0.5, 0],
      [0.704, 0],
      [0.704, 0.065],
      [0.843, 0.065],
      [0.843, 0.148],
      [0.926, 0.148],
      [0.926, 0.296],
      [1, 0.296],
    ]),
  },
  "pixel-triangle": {
    corners: mirror(1, [
      [0.11, 0.5],
      [0.113, 0],
      [0.287, 0],
      [0.287, 0.087],
      [0.421, 0.087],
      [0.421, 0.17],
      [0.56, 0.17],
      [0.56, 0.265],
      [0.674, 0.265],
      [0.675, 0.344],
      [0.789, 0.344],
      [0.789, 0.439],
      [0.888, 0.439],
    ]),
  },
  bun: {
    corners: mirror(2, [
      [0.796, 0.5],
      [0.853, 0.518, 1],
      [0.992, 0.631, 1],
      [0.968, 1, 1],
    ]),
  },
  heart: {
    corners: mirror(1, [
      [0.5, 0.268, 0.016],
      [0.792, -0.066, 0.958],
      [1.064, 0.276, 1],
      [0.501, 0.946, 0.129],
    ]),
  },
} satisfies Record<string, ShapeDefinition>

type ShapeName = keyof typeof shapes

/** The names of all shapes, in the order in which Material shows them. */
const shapeNames = Object.keys(shapes) as ShapeName[]

/** Clockwise angle from one direction to another, from -180 to 180 degrees, in radians. */
function angleBetween([fromX, fromY]: Point, [toX, toY]: Point) {
  return Math.atan2(fromX * toY - fromY * toX, fromX * toX + fromY * toY)
}

function mix([fromX, fromY]: Point, [toX, toY]: Point, amount: number): Point {
  return [fromX + (toX - fromX) * amount, fromY + (toY - fromY) * amount]
}

function getDistance([fromX, fromY]: Point, [toX, toY]: Point) {
  return Math.hypot(toX - fromX, toY - fromY)
}

/** Points on the outline that the corners make, close enough together to look round. */
function getOutline(corners: Corner[]) {
  const parts = corners.map(([x, y, radius = 0, smoothing = 0], index) => {
    const corner: Point = [x, y]
    const [previousX, previousY] = corners.at(index - 1)!
    const [nextX, nextY] = corners[(index + 1) % corners.length]!
    const previous: Point = [previousX, previousY]
    const next: Point = [nextX, nextY]
    const side = getDistance(corner, next)
    /** Directions of the two sides, seen from the corner. */
    const toPrevious = mix(
      [0, 0],
      [previousX - x, previousY - y],
      1 / getDistance(corner, previous)
    )
    const toNext = mix([0, 0], [nextX - x, nextY - y], 1 / side)
    const halfAngle = Math.abs(angleBetween(toPrevious, toNext)) / 2
    /** How much of each side the round part takes. */
    const cut = radius / Math.tan(halfAngle)
    return { corner, toPrevious, toNext, side, halfAngle, cut, smoothing }
  })

  // Corners that need more than a whole side share it: first for the radius, then for smoothing.
  const sides = parts.map(({ side, cut, smoothing }, index) => {
    const next = parts[(index + 1) % parts.length]!
    const cuts = cut + next.cut
    const smoothCuts = cut * smoothing + next.cut * next.smoothing
    return {
      radius: Math.min(1, side / cuts),
      smoothing: Math.min(1, Math.max(0, side - cuts) / (smoothCuts || 1)),
    }
  })

  return parts.flatMap((part, index) => {
    const { corner, toPrevious, toNext, halfAngle, smoothing } = part
    const before = sides.at(index - 1)!
    const after = sides[index]!
    const cut = part.cut * Math.min(before.radius, after.radius)
    if (cut < 1e-6) return [corner]

    const radius = cut * Math.tan(halfAngle)
    const middle = mix(toPrevious, toNext, 0.5)
    const center = mix(
      corner,
      [corner[0] + middle[0], corner[1] + middle[1]],
      Math.hypot(cut, radius) / Math.hypot(...middle)
    )

    /** The part of the corner on one side, from the side to where the circle begins. */
    function getBend(side: Point, otherSide: Point, smoothing: number) {
      // Smoothing starts the bend earlier and ends it closer to the middle of the corner.
      const [onCircleX, onCircleY] = mix(side, otherSide, smoothing / 2)
      const normal: Point = [
        corner[0] + onCircleX * cut - center[0],
        corner[1] + onCircleY * cut - center[1],
      ]
      const end = mix(
        center,
        [center[0] + normal[0], center[1] + normal[1]],
        radius / Math.hypot(...normal)
      )
      if (smoothing === 0) return [end]

      const start = cut * (1 + smoothing)
      /** Distance to where the side meets the tangent of the circle at `end`. */
      const meeting =
        ((end[0] - corner[0]) * normal[0] + (end[1] - corner[1]) * normal[1]) /
        (side[0] * normal[0] + side[1] * normal[1])
      const control = (start + 2 * meeting) / 3
      return Array.from({ length: 13 }, (_, step): Point => {
        const t = step / 12
        // A cubic curve, of which all points but the last are on the side.
        const onSide =
          (1 - t) ** 3 * start +
          3 * t * (1 - t) ** 2 * control +
          3 * t ** 2 * (1 - t) * meeting
        return [
          corner[0] * (1 - t ** 3) + side[0] * onSide + end[0] * t ** 3,
          corner[1] * (1 - t ** 3) + side[1] * onSide + end[1] * t ** 3,
        ]
      })
    }

    const bendIn = getBend(toPrevious, toNext, smoothing * before.smoothing)
    const bendOut = getBend(toNext, toPrevious, smoothing * after.smoothing)
    const [startX, startY] = bendIn.at(-1)!
    const [endX, endY] = bendOut.at(-1)!
    const start: Point = [startX - center[0], startY - center[1]]
    const sweep = angleBetween(start, [endX - center[0], endY - center[1]])
    const arc = Array.from({ length: 31 }, (_, step): Point => {
      const angle = (sweep * (step + 1)) / 32
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      return [
        center[0] + start[0] * cos - start[1] * sin,
        center[1] + start[0] * sin + start[1] * cos,
      ]
    })
    return [...bendIn, ...arc, ...bendOut.reverse()]
  })
}

/** Moves the outline to the middle of the square and makes it as large as fits. */
function fit(outline: Point[]) {
  const xs = outline.map(([x]) => x)
  const ys = outline.map(([, y]) => y)
  const left = Math.min(...xs)
  const top = Math.min(...ys)
  const width = Math.max(...xs) - left
  const height = Math.max(...ys) - top
  const size = Math.max(width, height)
  return outline.map(([x, y]): Point => [
    CENTER + (x - left - width / 2) / size,
    CENTER + (y - top - height / 2) / size,
  ])
}

/** Puts the point straight above the center first, and again at the end. */
function startAtTop(outline: Point[]) {
  const index = outline.findIndex(([x, y], index) => {
    const [previousX] = outline.at(index - 1)!
    return y < CENTER && previousX < CENTER - 1e-6 && x >= CENTER - 1e-6
  })
  const previous = outline.at(index - 1)!
  const next = outline[index]!
  const top = mix(
    previous,
    next,
    (CENTER - previous[0]) / (next[0] - previous[0])
  )
  return [top, ...outline.slice(index), ...outline.slice(0, index), top].filter(
    (point, index, points) =>
      index === 0 || getDistance(point, points[index - 1]!) > 1e-4
  )
}

/** Points in every polygon. */
const POINTS = 200

/**
 * Picks the points of the polygon. Each number has about the same direction in all shapes, or a
 * morph would look twisted. More of them go to where the outline bends, so that sharp corners
 * stay sharp.
 */
function resample(outline: Point[]) {
  let length = 0
  let turned = 0
  let direction = 0
  let bends = 0
  const last = outline.length - 1
  const stops = outline.flatMap((point, index) => {
    const isEnd = index === 0 || index === last
    const previous = outline[index === 0 ? last - 1 : index - 1]!
    const next = outline[index === last ? 1 : index + 1]!
    if (index > 0) {
      length += getDistance(previous, point)
      turned += angleBetween(
        [previous[0] - CENTER, previous[1] - CENTER],
        [point[0] - CENTER, point[1] - CENTER]
      )
      // Some outlines go back a little, such as those of petals.
      direction = Math.max(direction, turned)
    }
    const bend = Math.abs(
      angleBetween(
        [point[0] - previous[0], point[1] - previous[1]],
        [next[0] - point[0], next[1] - point[1]]
      )
    )
    const arriving = { point, length, direction, bends }
    // The first and the last point are the same corner.
    bends += isEnd ? bend / 2 : bend
    const leaving = { point, length, direction, bends }
    return [arriving, leaving]
  })
  const progress = stops.map(
    (stop) =>
      (0.2 * stop.length) / length +
      (0.4 * stop.direction) / direction +
      (0.4 * stop.bends) / bends
  )

  let stop = 0
  return Array.from({ length: POINTS }, (_, index) => {
    const target = index / POINTS
    while (progress[stop + 1]! < target) stop++
    const from = progress[stop]!
    const amount = (target - from) / (progress[stop + 1]! - from || 1)
    return mix(stops[stop]!.point, stops[stop + 1]!.point, amount)
  })
}

const paths = new Map<ShapeName, string>()

/** The shape as a value for the CSS property `clip-path`. */
function getShapePath(name: ShapeName) {
  const known = paths.get(name)
  if (known) return known

  const { corners, scaleY = 1, rotate = 0 }: ShapeDefinition = shapes[name]
  const cos = Math.cos(rotate)
  const sin = Math.sin(rotate)
  const outline = getOutline(corners).map(([x, y]): Point => {
    const scaledY = y * scaleY
    return [x * cos - scaledY * sin, x * sin + scaledY * cos]
  })
  const points = resample(startAtTop(fit(outline)))
  const toPercent = (value: number) => `${Math.round(value * 1e4) / 100}%`
  const path = `polygon(${points.map(([x, y]) => `${toPercent(x)} ${toPercent(y)}`).join(",")})`
  paths.set(name, path)
  return path
}

/**
 * Crops an image or a background to one of the 35 shapes of Material, and morphs when `shape`
 * changes. It is for decoration, not for a container with a lot of text. The crop also hides
 * the focus ring and the shadow, so put it inside a button instead of on it.
 */
function Shape({
  shape,
  className,
  render,
  ...props
}: useRender.ComponentProps<"div"> & { shape: ShapeName }) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex shrink-0 items-center justify-center bg-primary-container object-cover text-primary-container-foreground transition-[clip-path] motion-spatial-default",
          className
        ),
        style: { clipPath: getShapePath(shape) },
      },
      props
    ),
    render,
    state: {
      slot: "shape",
      shape,
    },
  })
}

export { Shape, getShapePath, shapeNames, type ShapeName }
