declare module 'remote/Counter' {
  const provider: () => {
    render: (info: { dom: HTMLElement; [key: string]: unknown }) => Promise<void>
    destroy: (info: { moduleName: string; dom: HTMLElement }) => void
  }
  export default provider
}
