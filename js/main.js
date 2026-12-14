/* ======================================================================
 * Entry point: mount the React application
 * File: js/main.js
 * ====================================================================== */
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      error: null
    };
  }
  static getDerivedStateFromError(error) {
    return {
      error
    };
  }
  componentDidCatch(error, info) {
    if (window.console && window.console.error) {
      window.console.error('Zdravo crashed', error, info);
    }
  }
  render() {
    if (this.state.error) {
      return React.createElement('div', {
        className: 'min-h-screen flex items-center justify-center bg-canvas p-6 text-ink'
      }, React.createElement('div', {
        className: 'max-w-md w-full rounded-3xl border-2 border-line bg-surface p-6 text-center space-y-4 shadow-card'
      }, React.createElement(ZdravoMascot, {
        size: 72,
        mood: 'sad'
      }), React.createElement('h1', {
        className: 'text-xl font-extrabold'
      }, pick('Something went wrong', 'Nešto je pošlo naopako')), React.createElement('p', {
        className: 'text-sm font-bold text-ink-muted'
      }, pick('Zdravo hit an unexpected error. Your saved progress is still on this device.', 'Zdravo je naišao na neočekivanu grešku. Sačuvani napredak je i dalje na ovom uređaju.')), React.createElement('button', {
        type: 'button',
        onClick: () => window.location.reload(),
        className: 'btn-3d btn-green text-white font-extrabold text-xs uppercase px-5 py-3 rounded-2xl'
      }, pick('Reload Zdravo', 'Ponovo učitaj Zdravo'))));
    }
    return this.props.children;
  }
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(AppErrorBoundary, null, /*#__PURE__*/React.createElement(App, null)));
