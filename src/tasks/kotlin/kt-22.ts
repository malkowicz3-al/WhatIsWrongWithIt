import code from './kt-22.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-22',
  language: 'kotlin',
  title: 'Zarządzanie projektami',
  summary: 'Serwis pozwala administratorowi lub właścicielowi zmienić nazwę projektu, zarchiwizować go albo usunąć.',
  code,
  bugs: [
    {
      lines: [13, 18, 23],
      category: 'DRY',
      hint: 'Ile miejsc trzeba zmienić, gdy dojdzie rola MAINTAINER?',
      description: 'DRY: ten sam warunek uprawnień jest skopiowany w trzech metodach. Wydziel prywatną funkcję requireManager(user) (albo właściwość Role.canManage) i wywołuj ją w każdej metodzie.',
    },
  ],
} satisfies Task;
