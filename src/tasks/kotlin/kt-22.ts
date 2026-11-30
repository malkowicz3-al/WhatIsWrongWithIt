import code from './kt-22.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-22',
  language: 'kotlin',
  title: 'Zarządzanie projektami',
  summary: 'Serwis pozwala administratorowi lub właścicielowi zmienić nazwę projektu, zarchiwizować go, usunąć albo utworzyć jego kopię bez członków zespołu.',
  code,
  bugs: [
    {
      lines: [13, 18, 23, 28],
      category: 'DRY',
      hint: 'Ile miejsc trzeba zmienić, gdy dojdzie rola MAINTAINER?',
      description: 'DRY: ten sam warunek uprawnień jest skopiowany w czterech metodach. Wydziel prywatną funkcję requireManager(user) (albo właściwość Role.canManage) i wywołuj ją w każdej metodzie.',
    },
    {
      lines: [29, 30],
      category: 'semantyka',
      hint: 'Czy copy kopiuje też listę członków?',
      description: 'Płytka kopia: copy() kopiuje tylko referencję do memberIds, więc clear() na kopii czyści członków także oryginalnego projektu. Przekaż nową listę: project.copy(..., memberIds = mutableListOf()) — a najlepiej trzymaj w data class niemutowalną List.',
    },
  ],
} satisfies Task;
