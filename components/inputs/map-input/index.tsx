'use client';
import SelectBox, { ISelectBox } from '@/lib/shad/select-box';
import { Icon } from 'leaflet';
import markerIconPng from 'leaflet/dist/images/marker-icon.png';
import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
type Props<T> = {
  longitude: keyof T;
  latitude: keyof T;
} & ISelectBox<T>;

const MapInput = <T,>({ latitude, longitude, ...props }: Props<T>) => {
  function ChangeMapView({ coords }: { coords: [number, number] }) {
    const map = useMap();
    map.setView(coords, map.getZoom());

    return null;
  }
  return (
    <div className="flex flex-col gap-4">
      <SelectBox {...props} />
      <div className="overflow-hidden rounded-2xl">
        <MapContainer
          center={[
            props.value?.[longitude] as number,
            props.value?.[latitude] as number,
          ]}
          style={{ height: '150px', zIndex: 1 }}
          zoom={10}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker
            position={[
              props.value?.[longitude] as number,
              props.value?.[latitude] as number,
            ]}
            icon={
              new Icon({
                iconUrl: markerIconPng as any,
                iconSize: [25, 41],
                iconAnchor: [12, 41],
              })
            }
          >
            <Popup>
              A pretty CSS3 popup. <br /> Easily customizable.
            </Popup>
          </Marker>
          <ChangeMapView
            coords={[
              props.value?.[longitude] as number,
              props.value?.[latitude] as number,
            ]}
          />
        </MapContainer>
      </div>
    </div>
  );
};

export default MapInput;
