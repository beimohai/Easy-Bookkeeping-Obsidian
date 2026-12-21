/*
 * Easy-Bookkeeping-Obsidian
 * Copyright (C) 2025 Bei Mohai (beimohai)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

import { MarkdownRenderChild } from "obsidian";
import type BookkeepingPlugin from "./main";
import { transactionLink } from "./finance";
import { errorMessageZh } from "./utils";
import { planningOptions } from "./planning";
import { betaEnabled } from "./beta";

/** Read-only note embeds use UUIDs, so links survive storage conversion and file moves. */
export class LedgerBlock extends MarkdownRenderChild {
  private version = 0;
  private timer: number | undefined;
  constructor(container: HTMLElement, private readonly plugin: BookkeepingPlugin, private readonly source: string) { super(container); }
  onload(): void {
    const refresh = (): void => { if (this.timer !== undefined) window.clearTimeout(this.timer); this.timer = window.setTimeout(() => void this.render(), 150); };
    this.registerEvent(this.plugin.app.vault.on("modify", refresh));
    this.registerEvent(this.plugin.app.vault.on("create", refresh));
    this.registerEvent(this.plugin.app.vault.on("delete", refresh));
    this.registerEvent(this.plugin.app.vault.on("rename", refresh));
    this.register(() => { if (this.timer !== undefined) window.clearTimeout(this.timer); this.version++; });
    void this.render();
  }
  private async render(): Promise<void> {
    const version = ++this.version;
    if (!betaEnabled(this.plugin.settings, "embeds")) { this.containerEl.setText(this.plugin.t("请先在设置中启用对应Beta功能")); return; }
    try {
      const query = new Map<string, string>();
      for (const line of this.source.split(/\r?\n/)) {
        const index = line.indexOf(":");
        if (index >= 0) query.set(line.slice(0, index).trim(), line.slice(index + 1).trim());
      }
      const month = query.get("month"), account = query.get("account"), currency = query.get("currency");
      const requested = Number(query.get("limit") ?? planningOptions(this.plugin.settings).embedLimit);
      const limit = Number.isFinite(requested) ? Math.min(200, Math.max(1, Math.floor(requested))) : 20;
      const items = (await this.plugin.store.list()).filter((item) => (!month || item.date.startsWith(month)) && (!account || item.account === account) && (!currency || (item.finance?.currency ?? this.plugin.settings.finance.baseCurrency) === currency));
      if (version !== this.version) return;
      this.containerEl.empty();
      this.containerEl.createEl("p", { text: `${this.plugin.t("账目数量")}: ${items.length} · ${this.plugin.settings.finance.baseCurrency}` });
      const table = this.containerEl.createEl("table");
      for (const item of items.slice(0, limit)) {
        const row = table.createEl("tr");
        row.createEl("td", { text: item.date });
        row.createEl("td").createEl("a", { text: item.title, href: transactionLink(this.plugin.app.vault.getName(), item.id), cls: "bookkeeping-user-text" });
        row.createEl("td", { text: `${item.amount.toFixed(2)} ${this.plugin.settings.finance.baseCurrency}` });
      }
    } catch (error) { if (version === this.version) this.containerEl.setText(errorMessageZh(error)); }
  }
}
