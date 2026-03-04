export interface SystemModule {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  accessName?: string;
  order: number;
  submodules: Submodule[];
}

export interface Submodule {
  id: string;
  moduleId: string;
  name: string;
  icon?: string;
  url?: string;
  accessName?: string;
  order: number;
  moduleName?: string;
}

export interface GeneralSetting {
  id: string;
  name: string;
  logo?: string;
  smallLogo?: string;
}
