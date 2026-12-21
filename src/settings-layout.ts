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

/** Mark field rows once after rendering, avoiding dynamic :has selectors. */
export function markSettingFields(parent: HTMLElement): void {
  for (const row of Array.from(parent.querySelectorAll<HTMLElement>(".setting-item"))) {
    const control = row.querySelector<HTMLElement>(".setting-item-control");
    const hasField = Boolean(control?.querySelector('input:not([type="checkbox"]), select, textarea'));
    row.toggleClass("bookkeeping-field-setting", hasField);
    control?.toggleClass("bookkeeping-field-control", hasField);
  }
}
