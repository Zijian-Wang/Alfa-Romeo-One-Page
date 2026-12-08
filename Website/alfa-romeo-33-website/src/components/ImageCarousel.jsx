import { useRef } from 'react'
import openDoors from '../img/gallery/open-doors.webp'
import display from '../img/gallery/display.webp'
import cockpit from '../img/gallery/cockpit.webp'
import rearWheel from '../img/gallery/rear-wheel.webp'
import sideIntake from '../img/gallery/side-intake.webp'
import doorTrim from '../img/gallery/door-trim.webp'

const columns = [
  [[openDoors, 'Rear view of the 33 Stradale with both doors raised', 642, 457]],
  [
    [display, 'Red 33 Stradale on display', 422, 184],
    [cockpit, 'Steering wheel and instrument panel', 422, 253],
  ],
  [[rearWheel, 'Rear wheel and vented rear bodywork', 311, 457]],
  [
    [sideIntake, 'Air intake behind the side window', 422, 225],
    [doorTrim, 'Stitched leather door panel', 422, 212],
  ],
]

export default function ImageCarousel() {
  const drag = useRef(null)

  function startDrag(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const gallery = event.currentTarget
    drag.current = { id: event.pointerId, x: event.clientX, left: gallery.scrollLeft }
    gallery.setPointerCapture(event.pointerId)
    gallery.dataset.dragging = ''
  }

  function moveDrag(event) {
    const start = drag.current
    if (start?.id === event.pointerId) {
      event.currentTarget.scrollLeft = start.left + start.x - event.clientX
    }
  }

  function endDrag(event) {
    if (drag.current?.id !== event.pointerId) return
    drag.current = null
    const gallery = event.currentTarget
    delete gallery.dataset.dragging
    if (gallery.hasPointerCapture(event.pointerId)) gallery.releasePointerCapture(event.pointerId)
  }

  return (
    <div className="carousel" role="region" aria-label="33 Stradale photo gallery" tabIndex={0}
      onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag}
      onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
      <div className="gallery-track">
        {columns.map(column => (
          <div className="gallery-column" key={column[0][0]}>
            {column.map(([src, alt, width, height]) => (
              <img key={src} src={src} alt={alt} width={width} height={height}
                loading="lazy" draggable={false} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
