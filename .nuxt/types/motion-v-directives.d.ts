declare module 'vue' {
  interface GlobalDirectives {
    vMotion: typeof import('motion-v').vMotion
  }
}

export {}
