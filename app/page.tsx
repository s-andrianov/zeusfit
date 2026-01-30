import { mainButton, secondaryButton, miniApp, themeParams } from '@tma.js/sdk';

miniApp.mount();
themeParams.mount();
mainButton.mount();
secondaryButton.mount();
mainButton.setParams({
  bgColor: '#000000',
  hasShineEffect: true,
  isEnabled: true,
  isLoaderVisible: true,
  isVisible: true,
  text: 'My text',
  textColor: '#ffffff'
});
export default function Home() {
  return <div className="home">Welcome to the home page</div>;
}
