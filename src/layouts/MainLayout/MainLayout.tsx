import { Header } from "$/modules/header/components/Header";
import { useAuthSessionSync } from "$/modules/auth/handlers";
import type { ReactNode } from "react";

import classes from "./MainLayout.module.scss";

interface IProps {
  children: ReactNode;
}

export function MainLayout({ children }: IProps) {
  useAuthSessionSync();

  return (
    <div className={classes.wrap}>
      <Header />
      {children}
    </div>
  );
}
