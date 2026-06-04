import logo from '../../assets/images/Urbancart_transparent_bg.png';
import { IoNotificationsOutline } from 'react-icons/io5';
import { IoCartOutline } from 'react-icons/io5';
import { CgProfile } from 'react-icons/cg';
import { IoMenu } from 'react-icons/io5';
import { LiaWindowCloseSolid } from 'react-icons/lia';
import { IoArrowBackOutline } from 'react-icons/io5';
import {
  type MouseEventHandler,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import MenuSection from './components/menu-section';
import menu from '../../configurations/main-menu-configuration.json';
import { useNavigate } from 'react-router-dom';
import { useKeycloak } from '@react-keycloak/web';

const MainLayout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const { keycloak, initialized } = useKeycloak();
  const sideMenu = useRef<HTMLDivElement | null>(null);
  const [step, setStep] = useState<number>(1);
  const activeMenu = useRef<any | undefined>(undefined);
  const onSideMenuIconClickHandler: MouseEventHandler<SVGElement> = (e) => {
    e.preventDefault();
    if (sideMenu.current) sideMenu.current.style.display = 'flex';
  };
  const sideMenuOnClose: MouseEventHandler<SVGElement> = (e) => {
    e.preventDefault();
    setStep(1);
    activeMenu.current = undefined;
    if (sideMenu.current) sideMenu.current.style.display = 'none';
  };
  const NavigateTo = (func: () => void) => {
    if (sideMenu.current) sideMenu.current.style.display = 'none';
    func();
    setStep(1);
  };
  // useEffect(() => {
  //   if (initialized && keycloak.authenticated) {
  //     console.log('Token:', keycloak.token);
  //   }
  // }, [initialized, keycloak.authenticated]);
  return (
    <div className="bg-grayx">
      <div
        ref={sideMenu}
        className="w-full h-screen absolute hidden bg-[#000000cc]"
      >
        <div className="bg-white bg-opacity-100 h-full flex flex-col">
          <div className="flex items-center justify-center gap-1 p-2 bg-black text-white text-3xl">
            <CgProfile size="3rem" />
            <h2>Hello, sign in</h2>
          </div>
          <div className="bg-slate-300 h-full">
            {step === 1 &&
              menu.map((x) => {
                return (
                  <div key={x.menuTitle}>
                    <MenuSection
                      visible={
                        x.authenticated
                          ? keycloak.authenticated &&
                            keycloak.hasRealmRole('admin')
                            ? true
                            : false
                          : true
                      }
                      title={x.menuTitle}
                      items={x.menu.map((y) => {
                        return {
                          name: y.menuItem,
                          rightArrow: true,
                          onClick: () => {
                            activeMenu.current = y;
                            setStep(2);
                          },
                        };
                      })}
                    />
                  </div>
                );
              })}
            {step === 2 && !!activeMenu ? (
              <div>
                <div
                  className="flex items-center justify-around px-2 py-2 text-xl font-semibold hover:cursor-pointer"
                  onClick={() => {
                    setStep(1);
                    activeMenu.current = undefined;
                  }}
                >
                  <IoArrowBackOutline />
                  <h2>MAIN MENU</h2>
                </div>
                <hr className="my-2" />
                <MenuSection
                  title={activeMenu.current.menuItem}
                  items={activeMenu.current.subMenu.map((b: any) => {
                    return {
                      name: b.subMenuItem,
                      onClick: () =>
                        NavigateTo(() => navigate(b.link, { replace: true })),
                    };
                  })}
                />
              </div>
            ) : (
              <></>
            )}
          </div>
        </div>
        <span>
          <LiaWindowCloseSolid
            size="3rem"
            className="hover:cursor-pointer text-white"
            onClick={sideMenuOnClose}
          />
        </span>
      </div>
      <div className="text-4xl h-screen flex flex-col">
        <header className=" h-16 text-black flex items-center justify-between bg-[#dde0e4] px-2">
          <div className="flex items-center">
            <IoMenu
              className="hover:cursor-pointer"
              onClick={onSideMenuIconClickHandler}
            />
            <img src={logo} className="w-[4rem] h-[4rem]" />
            <h1 className="text-3xl font-semibold">UrbanCart</h1>
          </div>

          <div className="flex gap-2">
            <div className="flex">
              <IoNotificationsOutline />
              <span className="text-[0.8rem] bg-red-700 w-[1.5rem] h-[1.5rem] p-1 -ml-2 -mt-1 flex items-center justify-center text-white rounded-xl">
                25
              </span>
            </div>
            <div className="flex">
              <IoCartOutline />
              <span className="text-[0.8rem] bg-red-700 w-[1.5rem] h-[1.5rem] p-1 -ml-2 -mt-1 flex items-center justify-center text-white rounded-xl">
                25
              </span>
            </div>
            <div className="flex">
              <CgProfile onClick={() => keycloak.login()} />
              <CgProfile onClick={() => keycloak.logout()} />
            </div>
          </div>
        </header>
        <main className="flex flex-row flex-1">
          <section className="w-full bg-white">{children}</section>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
