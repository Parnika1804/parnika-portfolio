import { Component } from 'react';
import { Terminal } from 'lucide-react';

export class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (this.props.onError) {
      this.props.onError(error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="scene-stage fallback-retro-grid flex items-end justify-end p-6">
            <div className="arcade-panel inline-flex items-center gap-2 px-3 py-1.5 font-ui text-[11px] text-electric-green">
              <Terminal size={13} />
              <span>2D ARCADE FALLBACK ACTIVE</span>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
