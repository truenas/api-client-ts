import { TrueNasSocket } from '@/connection/truenas-socket';
import { socketScheme, type TransportFactory } from '@/types/transport.type';

/** The default transport: a WebSocket to `ws://` or `wss://` + hostname + path. */
export const webSocketTransport: TransportFactory = (target, events) => new TrueNasSocket({
  url: `${socketScheme(target.protocol)}//${target.hostname}${target.path}`,
  openObserver: { next: () => events.opened() },
  closeObserver: { next: (event: CloseEvent) => events.closed(event) },
});
