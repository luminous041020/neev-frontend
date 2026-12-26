'use client';

import { useEffect, useState } from 'react';
import { RMS } from '../data/constants';
import { getRoomImage } from '../utils/artGenerator';

export default function RoomShowcase({ paintings, onSelectRoom }) {
  const [roomImages, setRoomImages] = useState({});

  useEffect(() => {
    const imgs = {};
    RMS.forEach((r) => {
      imgs[r.n] = getRoomImage(r, paintings);
    });
    setRoomImages(imgs);
  }, [paintings]);

  return (
    <section className="rm2" aria-labelledby="heading-rooms">
      <h2 id="heading-rooms">Shop by Room</h2>
      <div className="rc" role="region" aria-label="Shop by Room carousel">
        {RMS.map((r) => (
          <article className="rcd" key={r.n} id={`room-card-${r.n.toLowerCase().replace(/\s+/g, '-')}`}>
            {roomImages[r.n] && (
              <img
                alt={`Paintings on the wall in ${r.n}`}
                src={roomImages[r.n]}
                loading="lazy"
              />
            )}
            <div className="rcb">
              <span>{r.n}</span>
              <button
                onClick={() => onSelectRoom(r.n)}
                aria-label={`Explore paintings for ${r.n}`}
                id={`btn-explore-${r.n.toLowerCase().replace(/\s+/g, '-')}`}
              >
                Explore
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
