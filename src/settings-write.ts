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

import type BookkeepingPlugin from "./main";

/** Keep failed persistence from leaving phantom entries in the open form. */
export async function saveSettingField<T, K extends keyof T>(plugin: BookkeepingPlugin, target: T, key: K, value: T[K]): Promise<void> {
  const previous = target[key];
  target[key] = value;
  try { await plugin.saveSettingsQuietly(); }
  catch (error) {
    if (target[key] === value) target[key] = previous;
    throw error;
  }
}
