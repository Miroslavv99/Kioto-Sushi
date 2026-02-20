Menu:
Хранит состояние - selectedTab,
Имеет хендлер(id) для сетера выбраного раздела,
Рендерит MenuTabs(хендлер для selectedTab), MenuSection(передаем состояние selectedTab)

Tab(url, название, хендлер):
Рендерит вкладку меню с первой фотографией
Вешаем onClick(() => хендлер(id))

MenuTabs(хендлер для selectedTab):
Рендерит Tab(url, название, хендлер)

DishCard(url, название, описание):
рендерит карточку рола

ColdRollSection:
Рендерит карточки холодных ролов <DishCard url название описание />

MenuSection(selectedTab):
хранит обьект с айди и Компонентами
Рендерит секцию ролов исходя их состояния
return: selectedTab ? обьект[selectedTab] : null
