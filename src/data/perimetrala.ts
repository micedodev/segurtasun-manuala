import { Content as FirewallContent } from '../../contenidos/eu/perimetral/firewall.md';
import { Content as VpnContent } from '../../contenidos/eu/perimetral/vpn.md';
import { Content as DmzContent } from '../../contenidos/eu/perimetral/dmz.md';
import { Content as ProxyContent } from '../../contenidos/eu/perimetral/proxy.md';

export type Kontrola = {
  slug: string;
  izena: string;
  etiketa: string;
  laburpena: string;
  Content: typeof FirewallContent;
};

export const KONTROLAK: Kontrola[] = [
  {
    slug: 'firewall',
    izena: 'Firewall',
    etiketa: 'Sareko mugako iragazketa',
    laburpena: 'Arau ordenatuekin erabakitzen du zein konexio sar eta atera daitezkeen.',
    Content: FirewallContent,
  },
  {
    slug: 'vpn',
    izena: 'VPN',
    etiketa: 'Urruneko sarbide segurua',
    laburpena: 'Sare publiko baten gainean bi muturren arteko tunel zifratu eta autentikatua sortzen du.',
    Content: VpnContent,
  },
  {
    slug: 'dmz',
    izena: 'DMZ',
    etiketa: 'Sare-segmentazioa',
    laburpena: 'Kanpotik eskuragarri dauden zerbitzuak barne saretik bereizten ditu.',
    Content: DmzContent,
  },
  {
    slug: 'proxy',
    izena: 'Proxy',
    etiketa: 'Aplikazio-geruzako bitartekaria',
    laburpena: 'Bezeroaren izenean konektatzen da, eskaerak aztertu eta politikak aplikatzeko.',
    Content: ProxyContent,
  },
];
