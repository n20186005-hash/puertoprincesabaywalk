import { cityVisit } from './visit-city';
import { coastVisit } from './visit-coast';
import { natureVisit } from './visit-nature';
import { southVisit } from './visit-south';
import type { VisitGuides } from './visit-types';

export const visitGuides: VisitGuides = { ...cityVisit, ...coastVisit, ...natureVisit, ...southVisit };

export const visitLabels = {
  en: {
    name: 'Name', advice: 'Plan your visit', about: 'About and management',
    discovery: 'History, setting and experience', stay: 'Where to stay', directions: 'Address and map',
  },
  fil: {
    name: 'Pangalan', advice: 'Plano sa pagbisita', about: 'Tungkol sa lugar at tagapamahala',
    discovery: 'Kasaysayan, paligid at mga karanasan', stay: 'Saan matutulog', directions: 'Direksiyon at mapa',
  },
  zh: {
    name: '景点名称', advice: '游览建议', about: '关于景点与管理主体',
    discovery: '发现魅力', stay: '住宿建议', directions: '交通指南与地图',
  },
};
