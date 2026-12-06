export interface DomainEvent { topic: string; key: string; payload: unknown; at: string; }

export class EventBus {
  private log: DomainEvent[] = [];
  publish(topic: string, key: string, payload: unknown): DomainEvent {
    const event = { topic, key, payload, at: new Date().toISOString() };
    this.log.push(event);
    return event;
  }
  read(topic: string): DomainEvent[] { return this.log.filter((event) => event.topic === topic); }
}
