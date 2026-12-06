export interface SensorPacket { deviceId: string; farmId: string; moisture: number; tempC: number; sentAt: string; }

export function acceptPacket(packet: SensorPacket): SensorPacket {
  if (packet.moisture < 0 || packet.moisture > 100) throw new Error("Soil moisture is out of range");
  return packet;
}
