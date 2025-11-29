import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PackageDefinitionService {

  // 🟢 All Brooke package definitions (local frontend mapping)
  private packages: Record<string, any> = {

    // =====================================================================
    // 🟦 WESTLAKE STUDIO
    // =====================================================================
    ws_private_single: {
      key: 'ws_private_single',
      name: 'Westlake Studio — Private Session (Single)',
      priceInDollars: 140,
      totalSessions: 1
    },
    ws_private_5pack: {
      key: 'ws_private_5pack',
      name: 'Westlake Studio — Private Session (5 Pack)',
      priceInDollars: 600,
      totalSessions: 5
    },
    ws_private_10pack: {
      key: 'ws_private_10pack',
      name: 'Westlake Studio — Private Session (10 Pack)',
      priceInDollars: 1100,
      totalSessions: 10
    },

    ws_group_single: {
      key: 'ws_group_single',
      name: 'Westlake Studio — Group Reformer (Single)',
      priceInDollars: 60,
      totalSessions: 1,
      maxPeople: 4
    },
    ws_group_5pack: {
      key: 'ws_group_5pack',
      name: 'Westlake Studio — Group Reformer (5 Pack)',
      priceInDollars: 250,
      totalSessions: 5,
      maxPeople: 4
    },
    ws_group_10pack: {
      key: 'ws_group_10pack',
      name: 'Westlake Studio — Group Reformer (10 Pack)',
      priceInDollars: 450,
      totalSessions: 10,
      maxPeople: 4
    },

    ws_duet_single: {
      key: 'ws_duet_single',
      name: 'Westlake Studio — Duet Class (Single)',
      priceInDollars: 170,
      totalSessions: 1
    },
    ws_duet_5pack: {
      key: 'ws_duet_5pack',
      name: 'Westlake Studio — Duet Class (5 Pack)',
      priceInDollars: 750,
      totalSessions: 5
    },

    // =====================================================================
    // ❤️ BRENTWOOD STUDIO (NEW)
    // =====================================================================
    bw_private_single: {
      key: 'bw_private_single',
      name: 'Brentwood Studio — Private Session (Single)',
      priceInDollars: 165,
      totalSessions: 1
    },
    bw_private_5pack: {
      key: 'bw_private_5pack',
      name: 'Brentwood Studio — Private Session (5 Pack)',
      priceInDollars: 775,
      totalSessions: 5
    },
    bw_duet_single: {
      key: 'bw_duet_single',
      name: 'Brentwood Studio — Duet Session (Single)',
      priceInDollars: 250,
      totalSessions: 1
    }
  };

  // Utility formatting fallback
  private autoFormat(key: string): string {
    let parts = key.split('_');
    let studio = parts.shift();
    studio = studio?.toUpperCase() || "STUDIO";
    let last = parts.pop() || "";
    let middle = parts.map(p =>
      p.charAt(0).toUpperCase() + p.slice(1)
    ).join(' ');

    if (/^\d+pack$/.test(last)) {
      let num = last.replace('pack', '');
      last = `(${num} Pack)`;
    } else if (last === "single") {
      last = "(Single)";
    } else {
      last = last.charAt(0).toUpperCase() + last.slice(1);
    }

    return `${studio} ${middle} ${last}`.trim();
  }

  getPackage(key: string) {
    if (this.packages[key]) {
      return this.packages[key];
    }

    // fallback
    return {
      key,
      name: this.autoFormat(key),
      priceInDollars: 0,
      totalSessions: 0
    };
  }

  listAll() {
    return Object.values(this.packages);
  }
}
