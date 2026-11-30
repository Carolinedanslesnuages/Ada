// Dossiers du lanceur sur la machine : ~/.config/ada (profils) et ~/.local/state/ada (conversations, traces).
// Ils s'appelaient glm-ada, d'après le premier modèle branché ; l'ancien dossier reste lu tant que le nouveau n'existe pas.
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const NEW_NAME = 'ada'
const OLD_NAME = 'glm-ada'

function pick(base, home) {
  const current = join(home, ...base, NEW_NAME)
  const legacy = join(home, ...base, OLD_NAME)
  return !existsSync(current) && existsSync(legacy) ? legacy : current
}

/** Profils (`env`, `<profil>.env`). */
export const configFolder = (home = homedir()) => pick(['.config'], home)
/** Conversations reprises (`sessions/`) et traces de débogage (`runs/`). */
export const stateFolder = (home = homedir()) => pick(['.local', 'state'], home)
