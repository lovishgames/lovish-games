import { Component, ErrorInfo, ReactNode } from 'react';
interface Props { children: ReactNode; }
interface State { hasError: boolean; message: string; }
export class ErrorBoundary extends Component<Props, State> {
 public state: State = { hasError:false, message:'' };
 public static getDerivedStateFromError(error:Error):State {
  return { hasError:true, message:error.message || 'An unexpected error occurred.' };
 }
 public componentDidCatch(error:Error,errorInfo:ErrorInfo) { console.error('Uncaught error:',error,errorInfo); }
 private handleReset=()=>{ this.setState({hasError:false,message:''}); window.location.reload(); };
 public render() {
  if(this.state.hasError) return <div className="min-h-screen bg-[#0E1014] text-[#F4F5F7] flex items-center justify-center p-6"><div className="max-w-md w-full rounded-2xl bg-[#15181E] ring-1 ring-white/[0.1] p-7 text-center"><h1 className="font-display text-2xl font-semibold">Something went wrong</h1><p className="text-sm text-[#9BA2B0] mt-2">lovish-games ran into an unexpected error while loading the catalog.</p>{this.state.message && <p className="text-xs font-mono text-[#6E7686] mt-4 break-words">{this.state.message.slice(0,180)}</p>}<button type="button" onClick={this.handleReset} className="mt-6 px-5 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#FB923C] text-sm font-semibold text-[#0E1014]">Reload Page</button></div></div>;
  return this.props.children;
 }
}
