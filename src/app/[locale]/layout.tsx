import Header from '../../components/layouts/header/Header';
import Footer from "../../components/layouts/footer/Footer";
import {ReactNode} from "react";

interface RootLayoutProps {
  children: ReactNode;
}

export default async function RootLayout({children}: RootLayoutProps) {

  return (
    <>
      <Header />
      {children}
      <div id='modal-root'></div>
      <Footer />
    </>
  );
}
