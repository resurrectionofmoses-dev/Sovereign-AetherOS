
/**
 * --- LINK STABILIZER: THE 56K HEARTBEAT ---
 * Protocol: 0x03E2_LINK_MOTION
 * Ensures the line never "snaps" by maintaining a consistent data pulse.
 */

export interface LinkStatus {
    bandwidth: number; // kbps
    tension: number;   // 0-100%
    stable: boolean;
    packetCount: number;
}

class LinkStabilizer {
    private listeners: ((status: LinkStatus) => void)[] = [];
    private packetCount = 0;
    private interval: any = null;

    constructor() {
        this.start();
    }

    private start() {
        this.interval = setInterval(() => {
            this.packetCount++;
            this.notify();
        }, 800); // Steady 56k-ish pulse
    }

    private notify() {
        const status: LinkStatus = {
            bandwidth: 56.0 + (Math.random() * 0.4 - 0.2),
            tension: 42 + (Math.sin(Date.now() / 2000) * 5),
            stable: true,
            packetCount: this.packetCount
        };
        this.listeners.forEach(l => l(status));
    }

    public subscribe(fn: (status: LinkStatus) => void) {
        this.listeners.push(fn);
        return () => {
            this.listeners = this.listeners.filter(l => l !== fn);
        };
    }

    public getStatus(): LinkStatus {
        return {
            bandwidth: 56.6,
            tension: 45,
            stable: true,
            packetCount: this.packetCount
        };
    }
}

export const linkStabilizer = new LinkStabilizer();
