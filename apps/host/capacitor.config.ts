import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.mfdemo.host',
  appName: 'MF Host',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
  },
}

export default config
