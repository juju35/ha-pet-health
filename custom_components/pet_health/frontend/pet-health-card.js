/*
 * Pet Health cards: the health record of the pets of the home: vaccines, weight, parasite treatments and visits to the vet.
 * Served by the pet_health integration (https://github.com/juju35/ha-pet-health).
 */
const PET_HEALTH_CARD_VERSION = '1.1.0';

// UI strings, one entry per language (the names of the entities and of their states are Home Assistant's).
const STRINGS = {
  en: { title: 'Pet health', none: 'Add the Pet Health integration first', up_to_date: 'Up to date', to_come: '{p} · to come: {n}', all: 'All the pets', vaccines: 'Vaccines', weight: 'Weight', parasites: 'Parasites', outings: 'Outings', litter: 'Litter box', vet: 'Vet', vaccine: 'Vaccine', visit: 'Visit', treatment: 'Treatment', ideal: 'ideal', ideal_range: 'ideal {a} to {b} kg', upcoming: 'Coming up', never: 'nothing written', last_next: 'last · next', of_goal: 'out, of {n} min', seen: 'Seen on {d}', next_on: 'Next: {d}', followed: 'Followed by {n}', done: 'Done', f_pet: 'Pet', f_date: 'Date', f_weight: 'Weight (kg)', f_vaccine: 'Vaccine', f_visit: 'Reason of the visit', f_treatment: 'Product', f_note: 'Note', f_next: 'Next time', f_next_hint: 'Empty: same interval as before, or the usual one', save: 'Save', cancel: 'Cancel', record: 'Health record', delete: 'Delete?', female: 'female', male: 'male', ed_pets: 'Pets shown', expand: 'Show the full card', collapse: 'Back to the compact view', ed_title: 'Title', ed_animations: 'Animations', ed_illustration_theme: 'Illustration', ed_auto: 'Automatic (follows the theme)', ed_day: 'Day', ed_night: 'Night' },
  fr: { title: 'Carnet de santé', none: 'Ajoutez d\'abord l\'intégration Pet Health', up_to_date: 'À jour', to_come: '{p} · à venir : {n}', all: 'Tous les animaux', vaccines: 'Vaccins', weight: 'Poids', parasites: 'Parasites', outings: 'Sorties', litter: 'Litière', vet: 'Vétérinaire', vaccine: 'Vaccin', visit: 'Visite', treatment: 'Traitement', ideal: 'idéal', ideal_range: 'idéal {a} à {b} kg', upcoming: 'À venir', never: 'rien d\'écrit', last_next: 'dernier · prochain', of_goal: 'sorti, sur {n} min', seen: 'Vu le {d}', next_on: 'Prochaine fois : {d}', followed: 'Suivi par {n}', done: 'Fait', f_pet: 'Animal', f_date: 'Date', f_weight: 'Poids (kg)', f_vaccine: 'Vaccin', f_visit: 'Motif de la visite', f_treatment: 'Produit', f_note: 'Note', f_next: 'Prochaine fois', f_next_hint: 'Vide : même intervalle qu\'avant, ou l\'habituel', save: 'Enregistrer', cancel: 'Annuler', record: 'Carnet', delete: 'Supprimer ?', female: 'femelle', male: 'mâle', ed_pets: 'Animaux affichés', expand: 'Afficher la carte complète', collapse: 'Revenir à la vue compacte', ed_title: 'Titre', ed_animations: 'Animations', ed_illustration_theme: 'Illustration', ed_auto: 'Automatique (suit le thème)', ed_day: 'Jour', ed_night: 'Nuit' },
  de: { title: 'Gesundheitspass', none: 'Fügen Sie zuerst die Integration Pet Health hinzu', up_to_date: 'Alles aktuell', to_come: '{p} · anstehend: {n}', all: 'Alle Tiere', vaccines: 'Impfungen', weight: 'Gewicht', parasites: 'Parasiten', outings: 'Auslauf', litter: 'Katzentoilette', vet: 'Tierarzt', vaccine: 'Impfung', visit: 'Besuch', treatment: 'Behandlung', ideal: 'ideal', ideal_range: 'ideal {a} bis {b} kg', upcoming: 'Demnächst', never: 'nichts eingetragen', last_next: 'letzte · nächste', of_goal: 'draußen, von {n} min', seen: 'Gesehen am {d}', next_on: 'Nächstes Mal: {d}', followed: 'Verfolgt von {n}', done: 'Erledigt', f_pet: 'Tier', f_date: 'Datum', f_weight: 'Gewicht (kg)', f_vaccine: 'Impfung', f_visit: 'Grund des Besuchs', f_treatment: 'Mittel', f_note: 'Notiz', f_next: 'Nächstes Mal', f_next_hint: 'Leer: gleicher Abstand wie zuvor oder der übliche', save: 'Speichern', cancel: 'Abbrechen', record: 'Gesundheitspass', delete: 'Löschen?', female: 'weiblich', male: 'männlich', ed_pets: 'Angezeigte Tiere', expand: 'Vollständige Karte anzeigen', collapse: 'Zurück zur kompakten Ansicht', ed_title: 'Titel', ed_animations: 'Animationen', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisch (folgt dem Design)', ed_day: 'Tag', ed_night: 'Nacht' },
  es: { title: 'Cartilla de salud', none: 'Añada primero la integración Pet Health', up_to_date: 'Al día', to_come: '{p} · pendiente: {n}', all: 'Todas las mascotas', vaccines: 'Vacunas', weight: 'Peso', parasites: 'Parásitos', outings: 'Salidas', litter: 'Arenero', vet: 'Veterinario', vaccine: 'Vacuna', visit: 'Visita', treatment: 'Tratamiento', ideal: 'ideal', ideal_range: 'ideal {a} a {b} kg', upcoming: 'Próximamente', never: 'nada escrito', last_next: 'última · próxima', of_goal: 'fuera, de {n} min', seen: 'Visto el {d}', next_on: 'Próxima vez: {d}', followed: 'Seguido por {n}', done: 'Hecho', f_pet: 'Mascota', f_date: 'Fecha', f_weight: 'Peso (kg)', f_vaccine: 'Vacuna', f_visit: 'Motivo de la visita', f_treatment: 'Producto', f_note: 'Nota', f_next: 'Próxima vez', f_next_hint: 'Vacío: mismo intervalo que antes, o el habitual', save: 'Guardar', cancel: 'Cancelar', record: 'Cartilla', delete: '¿Eliminar?', female: 'hembra', male: 'macho', ed_pets: 'Mascotas mostradas', expand: 'Mostrar la tarjeta completa', collapse: 'Volver a la vista compacta', ed_title: 'Título', ed_animations: 'Animaciones', ed_illustration_theme: 'Ilustración', ed_auto: 'Automática (sigue el tema)', ed_day: 'Día', ed_night: 'Noche' },
  it: { title: 'Libretto sanitario', none: 'Aggiungi prima l\'integrazione Pet Health', up_to_date: 'Tutto in regola', to_come: '{p} · in arrivo: {n}', all: 'Tutti gli animali', vaccines: 'Vaccini', weight: 'Peso', parasites: 'Parassiti', outings: 'Uscite', litter: 'Lettiera', vet: 'Veterinario', vaccine: 'Vaccino', visit: 'Visita', treatment: 'Trattamento', ideal: 'ideale', ideal_range: 'ideale da {a} a {b} kg', upcoming: 'In arrivo', never: 'niente di scritto', last_next: 'ultimo · prossimo', of_goal: 'fuori, su {n} min', seen: 'Visto il {d}', next_on: 'Prossima volta: {d}', followed: 'Seguito da {n}', done: 'Fatto', f_pet: 'Animale', f_date: 'Data', f_weight: 'Peso (kg)', f_vaccine: 'Vaccino', f_visit: 'Motivo della visita', f_treatment: 'Prodotto', f_note: 'Nota', f_next: 'Prossima volta', f_next_hint: 'Vuoto: stesso intervallo di prima, o quello solito', save: 'Salva', cancel: 'Annulla', record: 'Libretto', delete: 'Eliminare?', female: 'femmina', male: 'maschio', ed_pets: 'Animali mostrati', expand: 'Mostra la scheda completa', collapse: 'Torna alla vista compatta', ed_title: 'Titolo', ed_animations: 'Animazioni', ed_illustration_theme: 'Illustrazione', ed_auto: 'Automatica (segue il tema)', ed_day: 'Giorno', ed_night: 'Notte' },
  nl: { title: 'Gezondheidsboekje', none: 'Voeg eerst de integratie Pet Health toe', up_to_date: 'Alles op orde', to_come: '{p} · komend: {n}', all: 'Alle dieren', vaccines: 'Vaccins', weight: 'Gewicht', parasites: 'Parasieten', outings: 'Uitjes', litter: 'Kattenbak', vet: 'Dierenarts', vaccine: 'Vaccin', visit: 'Bezoek', treatment: 'Behandeling', ideal: 'ideaal', ideal_range: 'ideaal {a} tot {b} kg', upcoming: 'Binnenkort', never: 'niets genoteerd', last_next: 'laatste · volgende', of_goal: 'buiten, van {n} min', seen: 'Gezien op {d}', next_on: 'Volgende keer: {d}', followed: 'Gevolgd door {n}', done: 'Gedaan', f_pet: 'Dier', f_date: 'Datum', f_weight: 'Gewicht (kg)', f_vaccine: 'Vaccin', f_visit: 'Reden van het bezoek', f_treatment: 'Middel', f_note: 'Notitie', f_next: 'Volgende keer', f_next_hint: 'Leeg: zelfde tussentijd als eerder, of de gebruikelijke', save: 'Opslaan', cancel: 'Annuleren', record: 'Boekje', delete: 'Verwijderen?', female: 'vrouwelijk', male: 'mannelijk', ed_pets: 'Getoonde dieren', expand: 'Volledige kaart tonen', collapse: 'Terug naar de compacte weergave', ed_title: 'Titel', ed_animations: 'Animaties', ed_illustration_theme: 'Illustratie', ed_auto: 'Automatisch (volgt het thema)', ed_day: 'Dag', ed_night: 'Nacht' },
  pt: { title: 'Boletim de saúde', none: 'Adicione primeiro a integração Pet Health', up_to_date: 'Em dia', to_come: '{p} · a vir: {n}', all: 'Todos os animais', vaccines: 'Vacinas', weight: 'Peso', parasites: 'Parasitas', outings: 'Saídas', litter: 'Caixa de areia', vet: 'Veterinário', vaccine: 'Vacina', visit: 'Visita', treatment: 'Tratamento', ideal: 'ideal', ideal_range: 'ideal {a} a {b} kg', upcoming: 'A seguir', never: 'nada escrito', last_next: 'última · próxima', of_goal: 'na rua, de {n} min', seen: 'Visto a {d}', next_on: 'Próxima vez: {d}', followed: 'Seguido por {n}', done: 'Feito', f_pet: 'Animal', f_date: 'Data', f_weight: 'Peso (kg)', f_vaccine: 'Vacina', f_visit: 'Motivo da visita', f_treatment: 'Produto', f_note: 'Nota', f_next: 'Próxima vez', f_next_hint: 'Vazio: mesmo intervalo de antes, ou o habitual', save: 'Guardar', cancel: 'Cancelar', record: 'Boletim', delete: 'Eliminar?', female: 'fêmea', male: 'macho', ed_pets: 'Animais mostrados', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_animations: 'Animações', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
  pl: { title: 'Książeczka zdrowia', none: 'Najpierw dodaj integrację Pet Health', up_to_date: 'Wszystko aktualne', to_come: '{p} · nadchodzi: {n}', all: 'Wszystkie zwierzęta', vaccines: 'Szczepienia', weight: 'Waga', parasites: 'Pasożyty', outings: 'Spacery', litter: 'Kuweta', vet: 'Weterynarz', vaccine: 'Szczepienie', visit: 'Wizyta', treatment: 'Zabieg', ideal: 'idealnie', ideal_range: 'idealnie {a} do {b} kg', upcoming: 'Wkrótce', never: 'nic nie zapisano', last_next: 'ostatnie · następne', of_goal: 'na dworze, z {n} min', seen: 'Wizyta: {d}', next_on: 'Następnym razem: {d}', followed: 'Śledzone przez {n}', done: 'Zrobione', f_pet: 'Zwierzę', f_date: 'Data', f_weight: 'Waga (kg)', f_vaccine: 'Szczepionka', f_visit: 'Powód wizyty', f_treatment: 'Środek', f_note: 'Notatka', f_next: 'Następny raz', f_next_hint: 'Puste: ten sam odstęp co wcześniej albo zwykły', save: 'Zapisz', cancel: 'Anuluj', record: 'Książeczka', delete: 'Usunąć?', female: 'samica', male: 'samiec', ed_pets: 'Pokazywane zwierzęta', expand: 'Pokaż pełną kartę', collapse: 'Wróć do widoku kompaktowego', ed_title: 'Tytuł', ed_animations: 'Animacje', ed_illustration_theme: 'Ilustracja', ed_auto: 'Automatycznie (zgodnie z motywem)', ed_day: 'Dzień', ed_night: 'Noc' },
  sr: { title: 'Здравствени картон', none: 'Прво додајте интеграцију за љубимце', up_to_date: 'Све је у реду', to_come: '{p} · предстоји: {n}', all: 'Сви љубимци', vaccines: 'Вакцине', weight: 'Тежина', parasites: 'Паразити', outings: 'Изласци', litter: 'Песак', vet: 'Ветеринар', vaccine: 'Вакцина', visit: 'Посета', treatment: 'Третман', ideal: 'идеално', ideal_range: 'идеално {a} до {b} kg', upcoming: 'Ускоро', never: 'ништа уписано', last_next: 'последња · следећа', of_goal: 'напољу, од {n} min', seen: 'Преглед: {d}', next_on: 'Следећи пут: {d}', followed: 'Прати {n}', done: 'Урађено', f_pet: 'Љубимац', f_date: 'Датум', f_weight: 'Тежина (kg)', f_vaccine: 'Вакцина', f_visit: 'Разлог посете', f_treatment: 'Средство', f_note: 'Белешка', f_next: 'Следећи пут', f_next_hint: 'Празно: исти размак као пре, или уобичајени', save: 'Сачувај', cancel: 'Откажи', record: 'Картон', delete: 'Обрисати?', female: 'женка', male: 'мужјак', ed_pets: 'Приказани љубимци', expand: 'Прикажи целу картицу', collapse: 'Назад на сажети приказ', ed_title: 'Наслов', ed_animations: 'Анимације', ed_illustration_theme: 'Илустрација', ed_auto: 'Аутоматски (прати тему)', ed_day: 'Дан', ed_night: 'Ноћ' },
  ro: { title: 'Carnet de sănătate', none: 'Adăugați mai întâi integrarea Pet Health', up_to_date: 'La zi', to_come: '{p} · urmează: {n}', all: 'Toate animalele', vaccines: 'Vaccinuri', weight: 'Greutate', parasites: 'Paraziți', outings: 'Ieșiri', litter: 'Litieră', vet: 'Veterinar', vaccine: 'Vaccin', visit: 'Vizită', treatment: 'Tratament', ideal: 'ideal', ideal_range: 'ideal {a} până la {b} kg', upcoming: 'Urmează', never: 'nimic scris', last_next: 'ultimul · următorul', of_goal: 'afară, din {n} min', seen: 'Văzut pe {d}', next_on: 'Data viitoare: {d}', followed: 'Urmărit de {n}', done: 'Făcut', f_pet: 'Animal', f_date: 'Dată', f_weight: 'Greutate (kg)', f_vaccine: 'Vaccin', f_visit: 'Motivul vizitei', f_treatment: 'Produs', f_note: 'Notă', f_next: 'Data viitoare', f_next_hint: 'Gol: același interval ca înainte sau cel obișnuit', save: 'Salvează', cancel: 'Anulează', record: 'Carnet', delete: 'Ștergeți?', female: 'femelă', male: 'mascul', ed_pets: 'Animale afișate', expand: 'Afișează cardul complet', collapse: 'Înapoi la vederea compactă', ed_title: 'Titlu', ed_animations: 'Animații', ed_illustration_theme: 'Ilustrație', ed_auto: 'Automat (urmează tema)', ed_day: 'Zi', ed_night: 'Noapte' },
  da: { title: 'Sundhedsbog', none: 'Tilføj først integrationen Pet Health', up_to_date: 'Alt er i orden', to_come: '{p} · kommende: {n}', all: 'Alle dyrene', vaccines: 'Vacciner', weight: 'Vægt', parasites: 'Parasitter', outings: 'Ture', litter: 'Kattebakke', vet: 'Dyrlæge', vaccine: 'Vaccine', visit: 'Besøg', treatment: 'Behandling', ideal: 'ideel', ideal_range: 'ideel {a} til {b} kg', upcoming: 'Kommer snart', never: 'intet skrevet', last_next: 'sidste · næste', of_goal: 'ude, af {n} min', seen: 'Set den {d}', next_on: 'Næste gang: {d}', followed: 'Følges af {n}', done: 'Udført', f_pet: 'Dyr', f_date: 'Dato', f_weight: 'Vægt (kg)', f_vaccine: 'Vaccine', f_visit: 'Grund til besøget', f_treatment: 'Middel', f_note: 'Note', f_next: 'Næste gang', f_next_hint: 'Tom: samme interval som før, eller det sædvanlige', save: 'Gem', cancel: 'Annuller', record: 'Bog', delete: 'Slet?', female: 'hun', male: 'han', ed_pets: 'Viste dyr', expand: 'Vis hele kortet', collapse: 'Tilbage til den kompakte visning', ed_title: 'Titel', ed_animations: 'Animationer', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisk (følger temaet)', ed_day: 'Dag', ed_night: 'Nat' },
  sv: { title: 'Hälsobok', none: 'Lägg först till integrationen Pet Health', up_to_date: 'Allt är i ordning', to_come: '{p} · kommande: {n}', all: 'Alla djuren', vaccines: 'Vacciner', weight: 'Vikt', parasites: 'Parasiter', outings: 'Promenader', litter: 'Kattlåda', vet: 'Veterinär', vaccine: 'Vaccin', visit: 'Besök', treatment: 'Behandling', ideal: 'idealisk', ideal_range: 'idealisk {a} till {b} kg', upcoming: 'Kommer snart', never: 'inget skrivet', last_next: 'senaste · nästa', of_goal: 'ute, av {n} min', seen: 'Sedd den {d}', next_on: 'Nästa gång: {d}', followed: 'Följs av {n}', done: 'Klart', f_pet: 'Djur', f_date: 'Datum', f_weight: 'Vikt (kg)', f_vaccine: 'Vaccin', f_visit: 'Skäl till besöket', f_treatment: 'Medel', f_note: 'Anteckning', f_next: 'Nästa gång', f_next_hint: 'Tomt: samma intervall som förut, eller det vanliga', save: 'Spara', cancel: 'Avbryt', record: 'Bok', delete: 'Ta bort?', female: 'hona', male: 'hane', ed_pets: 'Visade djur', expand: 'Visa hela kortet', collapse: 'Tillbaka till den kompakta vyn', ed_title: 'Titel', ed_animations: 'Animationer', ed_illustration_theme: 'Illustration', ed_auto: 'Automatiskt (följer temat)', ed_day: 'Dag', ed_night: 'Natt' },
  bg: { title: 'Здравен картон', none: 'Първо добавете интеграцията Pet Health', up_to_date: 'Всичко е наред', to_come: '{p} · предстои: {n}', all: 'Всички любимци', vaccines: 'Ваксини', weight: 'Тегло', parasites: 'Паразити', outings: 'Разходки', litter: 'Тоалетна', vet: 'Ветеринар', vaccine: 'Ваксина', visit: 'Посещение', treatment: 'Третиране', ideal: 'идеално', ideal_range: 'идеално {a} до {b} кг', upcoming: 'Предстои', never: 'нищо записано', last_next: 'последна · следваща', of_goal: 'навън, от {n} мин', seen: 'Преглед: {d}', next_on: 'Следващ път: {d}', followed: 'Следи се от {n}', done: 'Готово', f_pet: 'Любимец', f_date: 'Дата', f_weight: 'Тегло (кг)', f_vaccine: 'Ваксина', f_visit: 'Причина за посещението', f_treatment: 'Продукт', f_note: 'Бележка', f_next: 'Следващ път', f_next_hint: 'Празно: същият интервал като преди или обичайният', save: 'Запази', cancel: 'Отказ', record: 'Картон', delete: 'Изтриване?', female: 'женски', male: 'мъжки', ed_pets: 'Показани любимци', expand: 'Покажи цялата карта', collapse: 'Обратно към компактния изглед', ed_title: 'Заглавие', ed_animations: 'Анимации', ed_illustration_theme: 'Илюстрация', ed_auto: 'Автоматично (според темата)', ed_day: 'Ден', ed_night: 'Нощ' },
  ru: { title: 'Карта здоровья', none: 'Сначала добавьте интеграцию Pet Health', up_to_date: 'Всё в порядке', to_come: '{p} · предстоит: {n}', all: 'Все питомцы', vaccines: 'Прививки', weight: 'Вес', parasites: 'Паразиты', outings: 'Прогулки', litter: 'Лоток', vet: 'Ветеринар', vaccine: 'Прививка', visit: 'Визит', treatment: 'Обработка', ideal: 'идеально', ideal_range: 'идеально {a}–{b} кг', upcoming: 'Скоро', never: 'ничего не записано', last_next: 'последняя · следующая', of_goal: 'на улице, из {n} мин', seen: 'Осмотр: {d}', next_on: 'Следующий раз: {d}', followed: 'Следит {n}', done: 'Сделано', f_pet: 'Питомец', f_date: 'Дата', f_weight: 'Вес (кг)', f_vaccine: 'Прививка', f_visit: 'Причина визита', f_treatment: 'Средство', f_note: 'Заметка', f_next: 'Следующий раз', f_next_hint: 'Пусто: тот же интервал, что раньше, или обычный', save: 'Сохранить', cancel: 'Отмена', record: 'Карта', delete: 'Удалить?', female: 'самка', male: 'самец', ed_pets: 'Показанные питомцы', expand: 'Показать полную карточку', collapse: 'Вернуться к компактному виду', ed_title: 'Заголовок', ed_animations: 'Анимации', ed_illustration_theme: 'Иллюстрация', ed_auto: 'Автоматически (по теме)', ed_day: 'День', ed_night: 'Ночь' },
  uk: { title: 'Картка здоров\'я', none: 'Спершу додайте інтеграцію Pet Health', up_to_date: 'Усе гаразд', to_come: '{p} · попереду: {n}', all: 'Усі улюбленці', vaccines: 'Щеплення', weight: 'Вага', parasites: 'Паразити', outings: 'Прогулянки', litter: 'Лоток', vet: 'Ветеринар', vaccine: 'Щеплення', visit: 'Візит', treatment: 'Обробка', ideal: 'ідеально', ideal_range: 'ідеально {a}–{b} кг', upcoming: 'Незабаром', never: 'нічого не записано', last_next: 'останнє · наступне', of_goal: 'надворі, з {n} хв', seen: 'Огляд: {d}', next_on: 'Наступного разу: {d}', followed: 'Стежить {n}', done: 'Зроблено', f_pet: 'Улюбленець', f_date: 'Дата', f_weight: 'Вага (кг)', f_vaccine: 'Щеплення', f_visit: 'Причина візиту', f_treatment: 'Засіб', f_note: 'Нотатка', f_next: 'Наступного разу', f_next_hint: 'Порожньо: той самий проміжок, що раніше, або звичайний', save: 'Зберегти', cancel: 'Скасувати', record: 'Картка', delete: 'Видалити?', female: 'самиця', male: 'самець', ed_pets: 'Показані улюбленці', expand: 'Показати повну картку', collapse: 'Повернутися до компактного вигляду', ed_title: 'Заголовок', ed_animations: 'Анімації', ed_illustration_theme: 'Ілюстрація', ed_auto: 'Автоматично (за темою)', ed_day: 'День', ed_night: 'Ніч' },
  hu: { title: 'Egészségügyi könyv', none: 'Előbb adja hozzá a Pet Health integrációt', up_to_date: 'Minden rendben', to_come: '{p} · esedékes: {n}', all: 'Minden állat', vaccines: 'Oltások', weight: 'Súly', parasites: 'Élősködők', outings: 'Séták', litter: 'Alom', vet: 'Állatorvos', vaccine: 'Oltás', visit: 'Látogatás', treatment: 'Kezelés', ideal: 'ideális', ideal_range: 'ideális: {a}–{b} kg', upcoming: 'Hamarosan', never: 'nincs bejegyzés', last_next: 'legutóbbi · következő', of_goal: 'kint, {n} percből', seen: 'Vizsgálat: {d}', next_on: 'Következő: {d}', followed: 'Követi: {n}', done: 'Kész', f_pet: 'Állat', f_date: 'Dátum', f_weight: 'Súly (kg)', f_vaccine: 'Oltás', f_visit: 'A látogatás oka', f_treatment: 'Szer', f_note: 'Megjegyzés', f_next: 'Következő alkalom', f_next_hint: 'Üres: ugyanaz az időköz, mint korábban, vagy a szokásos', save: 'Mentés', cancel: 'Mégse', record: 'Könyv', delete: 'Törli?', female: 'nőstény', male: 'hím', ed_pets: 'Megjelenített állatok', expand: 'A teljes kártya megjelenítése', collapse: 'Vissza a kompakt nézethez', ed_title: 'Cím', ed_animations: 'Animációk', ed_illustration_theme: 'Illusztráció', ed_auto: 'Automatikus (a témát követi)', ed_day: 'Nappal', ed_night: 'Éjszaka' },
  sk: { title: 'Zdravotná karta', none: 'Najprv pridajte integráciu Pet Health', up_to_date: 'Všetko v poriadku', to_come: '{p} · čaká: {n}', all: 'Všetky zvieratá', vaccines: 'Očkovania', weight: 'Hmotnosť', parasites: 'Parazity', outings: 'Prechádzky', litter: 'Toaleta', vet: 'Veterinár', vaccine: 'Očkovanie', visit: 'Návšteva', treatment: 'Ošetrenie', ideal: 'ideálne', ideal_range: 'ideálne {a} až {b} kg', upcoming: 'Čoskoro', never: 'nič zapísané', last_next: 'posledné · ďalšie', of_goal: 'vonku, z {n} min', seen: 'Vyšetrenie: {d}', next_on: 'Nabudúce: {d}', followed: 'Sleduje {n}', done: 'Hotovo', f_pet: 'Zviera', f_date: 'Dátum', f_weight: 'Hmotnosť (kg)', f_vaccine: 'Očkovanie', f_visit: 'Dôvod návštevy', f_treatment: 'Prípravok', f_note: 'Poznámka', f_next: 'Nabudúce', f_next_hint: 'Prázdne: rovnaký odstup ako predtým alebo zvyčajný', save: 'Uložiť', cancel: 'Zrušiť', record: 'Karta', delete: 'Odstrániť?', female: 'samica', male: 'samec', ed_pets: 'Zobrazené zvieratá', expand: 'Zobraziť celú kartu', collapse: 'Späť na kompaktné zobrazenie', ed_title: 'Názov', ed_animations: 'Animácie', ed_illustration_theme: 'Ilustrácia', ed_auto: 'Automaticky (podľa motívu)', ed_day: 'Deň', ed_night: 'Noc' },
  cs: { title: 'Zdravotní karta', none: 'Nejprve přidejte integraci Pet Health', up_to_date: 'Vše v pořádku', to_come: '{p} · čeká: {n}', all: 'Všechna zvířata', vaccines: 'Očkování', weight: 'Hmotnost', parasites: 'Paraziti', outings: 'Procházky', litter: 'Toaleta', vet: 'Veterinář', vaccine: 'Očkování', visit: 'Návštěva', treatment: 'Ošetření', ideal: 'ideální', ideal_range: 'ideální {a} až {b} kg', upcoming: 'Brzy', never: 'nic zapsáno', last_next: 'poslední · další', of_goal: 'venku, z {n} min', seen: 'Vyšetření: {d}', next_on: 'Příště: {d}', followed: 'Sleduje {n}', done: 'Hotovo', f_pet: 'Zvíře', f_date: 'Datum', f_weight: 'Hmotnost (kg)', f_vaccine: 'Očkování', f_visit: 'Důvod návštěvy', f_treatment: 'Přípravek', f_note: 'Poznámka', f_next: 'Příště', f_next_hint: 'Prázdné: stejný odstup jako dříve nebo obvyklý', save: 'Uložit', cancel: 'Zrušit', record: 'Karta', delete: 'Smazat?', female: 'samice', male: 'samec', ed_pets: 'Zobrazená zvířata', expand: 'Zobrazit celou kartu', collapse: 'Zpět na kompaktní zobrazení', ed_title: 'Název', ed_animations: 'Animace', ed_illustration_theme: 'Ilustrace', ed_auto: 'Automaticky (podle motivu)', ed_day: 'Den', ed_night: 'Noc' },
  sl: { title: 'Zdravstveni karton', none: 'Najprej dodajte integracijo Pet Health', up_to_date: 'Vse je urejeno', to_come: '{p} · prihaja: {n}', all: 'Vse živali', vaccines: 'Cepljenja', weight: 'Teža', parasites: 'Zajedavci', outings: 'Sprehodi', litter: 'Stranišče', vet: 'Veterinar', vaccine: 'Cepljenje', visit: 'Obisk', treatment: 'Zaščita', ideal: 'idealno', ideal_range: 'idealno {a} do {b} kg', upcoming: 'Kmalu', never: 'nič zapisano', last_next: 'zadnje · naslednje', of_goal: 'zunaj, od {n} min', seen: 'Pregled: {d}', next_on: 'Naslednjič: {d}', followed: 'Spremlja {n}', done: 'Opravljeno', f_pet: 'Žival', f_date: 'Datum', f_weight: 'Teža (kg)', f_vaccine: 'Cepivo', f_visit: 'Razlog obiska', f_treatment: 'Pripravek', f_note: 'Opomba', f_next: 'Naslednjič', f_next_hint: 'Prazno: enak razmik kot prej ali običajen', save: 'Shrani', cancel: 'Prekliči', record: 'Karton', delete: 'Izbrišem?', female: 'samica', male: 'samec', ed_pets: 'Prikazane živali', expand: 'Prikaži celotno kartico', collapse: 'Nazaj na strnjen pogled', ed_title: 'Naslov', ed_animations: 'Animacije', ed_illustration_theme: 'Ilustracija', ed_auto: 'Samodejno (po temi)', ed_day: 'Dan', ed_night: 'Noč' },
  lv: { title: 'Veselības karte', none: 'Vispirms pievienojiet integrāciju Pet Health', up_to_date: 'Viss kārtībā', to_come: '{p} · gaidāms: {n}', all: 'Visi dzīvnieki', vaccines: 'Potes', weight: 'Svars', parasites: 'Parazīti', outings: 'Pastaigas', litter: 'Kaķu tualete', vet: 'Veterinārārsts', vaccine: 'Pote', visit: 'Vizīte', treatment: 'Apstrāde', ideal: 'ideāls', ideal_range: 'ideāls {a} līdz {b} kg', upcoming: 'Drīzumā', never: 'nekas nav ierakstīts', last_next: 'pēdējā · nākamā', of_goal: 'ārā, no {n} min', seen: 'Apskate: {d}', next_on: 'Nākamreiz: {d}', followed: 'Seko {n}', done: 'Paveikts', f_pet: 'Dzīvnieks', f_date: 'Datums', f_weight: 'Svars (kg)', f_vaccine: 'Pote', f_visit: 'Vizītes iemesls', f_treatment: 'Līdzeklis', f_note: 'Piezīme', f_next: 'Nākamreiz', f_next_hint: 'Tukšs: tāds pats intervāls kā iepriekš vai parastais', save: 'Saglabāt', cancel: 'Atcelt', record: 'Karte', delete: 'Dzēst?', female: 'mātīte', male: 'tēviņš', ed_pets: 'Rādītie dzīvnieki', expand: 'Rādīt pilnu karti', collapse: 'Atpakaļ uz kompakto skatu', ed_title: 'Virsraksts', ed_animations: 'Animācijas', ed_illustration_theme: 'Ilustrācija', ed_auto: 'Automātiski (pēc tēmas)', ed_day: 'Diena', ed_night: 'Nakts' },
  el: { title: 'Βιβλιάριο υγείας', none: 'Προσθέστε πρώτα την ενσωμάτωση Pet Health', up_to_date: 'Όλα εντάξει', to_come: '{p} · έρχονται: {n}', all: 'Όλα τα κατοικίδια', vaccines: 'Εμβόλια', weight: 'Βάρος', parasites: 'Παράσιτα', outings: 'Βόλτες', litter: 'Άμμος', vet: 'Κτηνίατρος', vaccine: 'Εμβόλιο', visit: 'Επίσκεψη', treatment: 'Αγωγή', ideal: 'ιδανικό', ideal_range: 'ιδανικό {a} έως {b} kg', upcoming: 'Προσεχώς', never: 'τίποτα γραμμένο', last_next: 'τελευταίο · επόμενο', of_goal: 'έξω, από {n} λεπτά', seen: 'Εξέταση: {d}', next_on: 'Επόμενη φορά: {d}', followed: 'Παρακολουθείται από {n}', done: 'Έγινε', f_pet: 'Κατοικίδιο', f_date: 'Ημερομηνία', f_weight: 'Βάρος (kg)', f_vaccine: 'Εμβόλιο', f_visit: 'Λόγος της επίσκεψης', f_treatment: 'Προϊόν', f_note: 'Σημείωση', f_next: 'Επόμενη φορά', f_next_hint: 'Κενό: ίδιο διάστημα με πριν ή το συνηθισμένο', save: 'Αποθήκευση', cancel: 'Ακύρωση', record: 'Βιβλιάριο', delete: 'Διαγραφή;', female: 'θηλυκό', male: 'αρσενικό', ed_pets: 'Κατοικίδια που εμφανίζονται', expand: 'Εμφάνιση πλήρους κάρτας', collapse: 'Επιστροφή στη συμπαγή προβολή', ed_title: 'Τίτλος', ed_animations: 'Κινούμενα σχέδια', ed_illustration_theme: 'Εικονογράφηση', ed_auto: 'Αυτόματα (σύμφωνα με το θέμα)', ed_day: 'Ημέρα', ed_night: 'Νύχτα' },
  'sr-Latn': { title: 'Zdravstveni karton', none: 'Prvo dodajte integraciju za ljubimce', up_to_date: 'Sve je u redu', to_come: '{p} · predstoji: {n}', all: 'Svi ljubimci', vaccines: 'Vakcine', weight: 'Težina', parasites: 'Paraziti', outings: 'Izlasci', litter: 'Pesak', vet: 'Veterinar', vaccine: 'Vakcina', visit: 'Poseta', treatment: 'Tretman', ideal: 'idealno', ideal_range: 'idealno {a} do {b} kg', upcoming: 'Uskoro', never: 'ništa upisano', last_next: 'poslednja · sledeća', of_goal: 'napolju, od {n} min', seen: 'Pregled: {d}', next_on: 'Sledeći put: {d}', followed: 'Prati {n}', done: 'Urađeno', f_pet: 'Ljubimac', f_date: 'Datum', f_weight: 'Težina (kg)', f_vaccine: 'Vakcina', f_visit: 'Razlog posete', f_treatment: 'Sredstvo', f_note: 'Beleška', f_next: 'Sledeći put', f_next_hint: 'Prazno: isti razmak kao pre, ili uobičajeni', save: 'Sačuvaj', cancel: 'Otkaži', record: 'Karton', delete: 'Obrisati?', female: 'ženka', male: 'mužjak', ed_pets: 'Prikazani ljubimci', expand: 'Prikaži celu karticu', collapse: 'Nazad na sažeti prikaz', ed_title: 'Naslov', ed_animations: 'Animacije', ed_illustration_theme: 'Ilustracija', ed_auto: 'Automatski (prati temu)', ed_day: 'Dan', ed_night: 'Noć' },
  'pt-BR': { title: 'Boletim de saúde', none: 'Adicione primeiro a integração Pet Health', up_to_date: 'Em dia', to_come: '{p} · a vir: {n}', all: 'Todos os animais', vaccines: 'Vacinas', weight: 'Peso', parasites: 'Parasitas', outings: 'Saídas', litter: 'Caixa de areia', vet: 'Veterinário', vaccine: 'Vacina', visit: 'Visita', treatment: 'Tratamento', ideal: 'ideal', ideal_range: 'ideal {a} a {b} kg', upcoming: 'A seguir', never: 'nada escrito', last_next: 'última · próxima', of_goal: 'na rua, de {n} min', seen: 'Visto a {d}', next_on: 'Próxima vez: {d}', followed: 'Seguido por {n}', done: 'Feito', f_pet: 'Animal', f_date: 'Data', f_weight: 'Peso (kg)', f_vaccine: 'Vacina', f_visit: 'Motivo da visita', f_treatment: 'Produto', f_note: 'Nota', f_next: 'Próxima vez', f_next_hint: 'Vazio: mesmo intervalo de antes, ou o habitual', save: 'Guardar', cancel: 'Cancelar', record: 'Boletim', delete: 'Eliminar?', female: 'fêmea', male: 'macho', ed_pets: 'Animais mostrados', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_animations: 'Animações', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
};
const DOMAIN = 'pet_health';
const BADGE = 'paw';
const LANGUAGES = Object.keys(STRINGS);

function cardLanguage(hass) {
  const language = hass?.locale?.language || hass?.language || 'en';
  const base = language.split('-')[0];
  return STRINGS[language] ? language : LANGUAGES.includes(base) ? base : 'en';
}

function tr(hass, key, vars = {}) {
  const text = STRINGS[cardLanguage(hass)][key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const icon = (name) => `<ha-icon icon="mdi:${name}"></ha-icon>`;

// ── Numbers and dates ────────────────────────────────────────────────────────
// Bare "pt" is Brazilian for Intl, European Portuguese for Home Assistant.
const locale = (hass) => (cardLanguage(hass) === 'pt' ? 'pt-PT' : cardLanguage(hass));

function fmt(hass, value, digits = 0) {
  return new Intl.NumberFormat(locale(hass), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

function zone(hass) {
  return hass?.locale?.time_zone === 'local' ? undefined : hass?.config?.time_zone;
}

function day(hass, value, options = { day: 'numeric', month: 'long' }) {
  // A bare day has no time zone to convert.
  const bare = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = new Date(bare ? `${value}T12:00:00Z` : value);
  return Number.isNaN(date.getTime()) ? String(value ?? '') : new Intl.DateTimeFormat(locale(hass), { ...options, timeZone: bare ? 'UTC' : zone(hass) }).format(date);
}

const known = (state) => Boolean(state) && !['unknown', 'unavailable'].includes(state.state);
const numeric = (state) => (known(state) && Number.isFinite(Number(state.state)) ? Number(state.state) : null);

// ── Pieces ───────────────────────────────────────────────────────────────────
const pill = (text, level = 'ok') => `<span class="pl ${level}"><i></i><span>${esc(text)}</span></span>`;
const tag = (text, level = 'na') => `<span class="pl ${level}"><span>${esc(text)}</span></span>`;
const disc = (name, level = 'na', dot = false) => `<span class="ci ${level}">${icon(name)}${dot ? '<b></b>' : ''}</span>`;
const act = (name, arg = '') => `data-act="${name}" data-arg="${esc(arg)}" data-k="${esc(`${name}-${arg}`)}"`;
const button = (name, arg, mdi, text, level = 'in') => `<button class="bt ${level}" type="button" ${act(name, arg)}>${icon(mdi)}${esc(text)}</button>`;


// ── What the integration knows ───────────────────────────────────────────────
const DEFAULTS = { illustration_theme: 'auto', animations: true };
const editorFields = () => [{ name: 'pets', selector: { device: { integration: DOMAIN, multiple: true } } }];
const DAY = 86400000;
// Days before the date: a monthly treatment would be orange half of the time with two weeks.
const SOON = { parasites: 7 };
const KINDS = { weight: 'scale-bathroom', visit: 'stethoscope', vaccine: 'needle', parasites: 'bug' };
const COLORS = { ok: '#2e8b3d', wa: '#c97b00', al: '#c62828', in: '#1565c0' };
const kindName = (hass, kind) => tr(hass, kind === 'parasites' ? 'treatment' : kind);

/** The day it is in the time zone of the home, as 2026-12-23. */
const today = (hass) => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: zone(hass) }).format(new Date());
const daysTo = (hass, date) => Math.round((Date.parse(date) - Date.parse(today(hass))) / DAY);
/** "in 9 days", then "Mar 2027" when it is far. */
function when(hass, date) {
  const days = daysTo(hass, date);
  if (Math.abs(days) > 60) return day(hass, date, { month: 'short', year: 'numeric' });
  return new Intl.RelativeTimeFormat(locale(hass), { numeric: 'auto' }).format(days, 'day');
}
const levelOf = (hass, date, kind) => {
  const days = daysTo(hass, date);
  return days < 0 ? 'al' : days <= (SOON[kind] ?? 14) ? 'wa' : 'ok';
};
const kilos = (hass, value) => `${fmt(hass, value, value < 10 && value % 1 ? 2 : 1).replace(/([.,]\d)0$/, '$1')} kg`;

function petModel(hass, id, entity) {
  const a = hass.states?.[entity]?.attributes || {};
  if (!a.pet) return null;
  const { pet } = a;
  const records = a.records || [];
  const of = (kind) => records.filter((r) => r.kind === kind).sort((x, y) => (x.date < y.date ? -1 : x.date > y.date ? 1 : 0));
  const dues = (a.dues || []).map((d) => ({ ...d, pet: id, who: pet.name, level: levelOf(hass, d.date, d.kind) }));
  const weights = of('weight');
  const weight = weights.at(-1)?.value;
  const off = weight === undefined ? 0 : pet.ideal_max && weight > pet.ideal_max ? weight - pet.ideal_max : pet.ideal_min && weight < pet.ideal_min ? weight - pet.ideal_min : 0;
  // The last one of each name.
  const vaccines = [...new Map(of('vaccine').map((r) => [r.name.toLowerCase(), r])).values()].sort((x, y) => ((x.next || '9') < (y.next || '9') ? -1 : 1));
  return { id, ...pet, entity, records, dues, weights, weight, off, vaccines, treated: of('parasites').at(-1), seen: of('visit').at(-1), level: dues.some((d) => d.level === 'al') ? 'al' : off || dues.some((d) => d.level === 'wa') ? 'wa' : 'ok' };
}

function cardModel(hass, config) {
  const wanted = [config.pets || []].flat();
  const own = Object.values(hass.entities || {}).filter((e) => e.platform === DOMAIN && e.translation_key === 'weight' && e.device_id && (!wanted.length || wanted.includes(e.device_id)));
  const pets = own.map((e) => petModel(hass, e.device_id, e.entity_id)).filter(Boolean);
  pets.sort((x, y) => (wanted.length ? wanted.indexOf(x.id) - wanted.indexOf(y.id) : x.name.localeCompare(y.name)));
  const dues = pets.flatMap((p) => p.dues).sort((x, y) => (x.date < y.date ? -1 : 1));
  const off = pets.find((p) => p.off);
  const level = pets.some((p) => p.level === 'al') ? 'al' : pets.some((p) => p.level === 'wa') ? 'wa' : pets.length ? 'ok' : 'na';
  const first = dues.find((d) => d.level !== 'ok');
  const species = new Set(pets.map((p) => p.species));
  return {
    ids: [...own.map((e) => e.entity_id), ...pets.flatMap((p) => [p.activity, p.litter, p.treatment]).filter(Boolean)],
    empty: !own.length,
    pets,
    dues,
    level,
    flags: [species.has('dog') || !species.size ? 'dog' : '', species.has('cat') || !species.size ? 'cat' : '', level === 'ok' ? 'wag' : ''].filter(Boolean),
    status: !pets.length ? '–' : first ? dueText(hass, first) : off ? `${off.name} ${gap(hass, off)}` : tr(hass, 'up_to_date'),
    sub: pets.length ? tr(hass, 'to_come', { p: pets.map((p) => p.name).join(', '), n: dues.filter((d) => daysTo(hass, d.date) <= 30).length }) : '',
  };
}

const soonest = (p) => p.dues.find((d) => d.level !== 'ok');
const dueText = (hass, d) => `${d.name || kindName(hass, d.kind)} ${when(hass, d.date)}`;
const gap = (hass, p) => (p.off ? `${p.off > 0 ? '+' : '−'}${kilos(hass, Math.abs(p.off))}` : p.ideal_min || p.ideal_max ? tr(hass, 'ideal') : kilos(hass, p.weight));

const FACES = {
  dog: '<circle cx="26" cy="26" r="26" fill="#f6dfc2"/><g transform="translate(12 72) scale(1.25)"><g transform="translate(0 0) scale(1)"><path d="M-17-6Q-26-14-23-22" stroke="#b9793f" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M-16 0V-9Q-17-24-4-26L6-30L12-14V0H6V-9L1-7V0H-5V-6H-10V0Z" fill="#c98a4d"/><path d="M6-28L12-14V0H8V-12Z" fill="#b9793f" fill-opacity=".55"/><circle cx="7" cy="-35" r="9.500" fill="#c98a4d"/><path d="M12-38Q22-36 21-31Q19-28 11-29Z" fill="#e3b27c"/><circle cx="20.500" cy="-34" r="2" fill="#2b2320"/><path d="M1-43Q-6-42-5-29Q0-28 3-37Z" fill="#8a5427"/><circle cx="10" cy="-37" r="1.400" fill="#2b2320"/><path d="M0-27L11-24" stroke="#d23a2d" stroke-width="3" stroke-linecap="round"/><circle cx="8" cy="-22" r="2" fill="#f2c94c"/></g></g>',
  cat: '<circle cx="26" cy="26" r="26" fill="#dbe4ea"/><g transform="translate(18 66) scale(1.45)"><g transform="translate(0 0) scale(1 1)"><path d="M-11-3Q-22-3-20-14Q-19-19-15-18" stroke="#555f69" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M-12 0Q-14-19 1-20L9-20Q11-8 9 0Z" fill="#6b7681"/><path d="M3 0V-10M8 0H3" stroke="#555f69" stroke-width="1.200"/><circle cx="5" cy="-25" r="7.500" fill="#6b7681"/><path d="M-2-28L-2-36L4-32ZM6-32L12-36L12-27Z" fill="#6b7681"/><path d="M-.5-30.500V-33.500L2-31.500ZM8.500-31.500L10.700-33.500V-30Z" fill="#e8a9a0"/><circle cx="3" cy="-25.500" r="1.200" fill="#d8ef7a"/><circle cx="8.500" cy="-25.500" r="1.200" fill="#d8ef7a"/><path d="M5-22.500H7L6-21.500Z" fill="#e8a9a0"/><path d="M4-6Q8-12 9-3V0H4Z" fill="#f2f4f5"/></g></g>',
};
const face = (p, size) => (FACES[p.species] ? `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 52 52" style="flex:none;border-radius:50%">${FACES[p.species]}</svg>` : `<span class="ci na" style="width:${size}px;height:${size}px;--mdc-icon-size:${Math.round(size * 0.55)}px">${icon({ rabbit: 'rabbit', bird: 'bird', horse: 'horse' }[p.species] || 'paw')}</span>`);

function age(hass, birth) {
  const [y, m, d] = birth.split('-').map(Number);
  const [ty, tm, td] = today(hass).split('-').map(Number);
  const months = (ty - y) * 12 + tm - m - (td < d ? 1 : 0);
  if (!(months >= 0)) return '';
  const unit = months < 24 ? 'month' : 'year';
  return new Intl.NumberFormat(locale(hass), { style: 'unit', unit, unitDisplay: 'long' }).format(unit === 'year' ? Math.floor(months / 12) : months);
}
const about = (hass, p) => [p.breed, p.birth && age(hass, p.birth)].filter(Boolean);
const reading = (hass, entity) => numeric(hass.states?.[entity]);

/** Vaccines, weight, parasites, then what the sensors say, or the vet. */
function signs(hass, p) {
  const due = (kind) => p.dues.find((d) => d.kind === kind);
  const of = (kind, last) => (due(kind) ? [due(kind).level, when(hass, due(kind).date)] : last ? ['ok', day(hass, last.date, { month: 'short', year: 'numeric' })] : ['na', '–']);
  const list = [
    ['needle', 'vaccines', ...of('vaccine', p.vaccines[0])],
    ['scale-bathroom', 'weight', ...(p.weight === undefined ? ['na', '–'] : [p.off ? 'wa' : 'ok', gap(hass, p)])],
    ['bug', 'parasites', ...of('parasites', p.treated)],
  ];
  const minutes = p.activity && reading(hass, p.activity);
  const visits = p.litter && reading(hass, p.litter);
  if (p.activity) list.push(['walk', 'outings', minutes === null ? 'na' : 'ok', minutes === null ? '–' : `${fmt(hass, minutes)} min`]);
  else if (p.litter) list.push(['paw', 'litter', visits === null ? 'na' : 'ok', visits === null ? '–' : fmt(hass, visits)]);
  else list.push(['stethoscope', 'vet', ...of('visit', p.seen)]);
  return `<span class="signs">${list.map(([mdi, name, level, text]) => `<span class="col ${level}">${disc(mdi, level, true)}<span class="sm" style="color:var(--tx);font-weight:500">${esc(tr(hass, name))}</span><span class="sm ctx">${esc(text)}</span></span>`).join('')}</span>`;
}

function upcoming(hass, dues) {
  if (!dues.length) return '';
  const steps = dues.slice(0, 3).map((d) => ({ ...d, mdi: KINDS[d.kind], text: `${d.who} · ${d.name || kindName(hass, d.kind)}` }));
  const now = { date: today(hass), level: 'in', mdi: 'calendar-clock', text: '' };
  const at = steps.findIndex((d) => d.date >= now.date);
  steps.splice(at < 0 ? steps.length : at, 0, now);
  const label = (d) => (d === now ? when(hass, d.date) : day(hass, d.date, { day: 'numeric', month: 'short' }));
  return `<div class="tl"><span class="nm">${esc(tr(hass, 'upcoming'))}</span><div class="steps">${steps.map((d) => `<div class="col"><span class="sm" style="color:var(--tx);font-weight:500">${esc(label(d))}</span><i style="background:${COLORS[d.level]}">${icon(d.mdi)}</i><span class="sm">${esc(d.text)}</span></div>`).join('')}</div></div>`;
}

/** The weights of the last year, over the ideal range. */
function curve(hass, p) {
  const end = Date.parse(today(hass));
  const start = end - 365 * DAY;
  const shown = p.weights.filter((r) => Date.parse(r.date) >= start);
  if (!shown.length) return '';
  const all = [...shown.map((r) => r.value), p.ideal_min, p.ideal_max].filter(Boolean);
  const margin = Math.max((Math.max(...all) - Math.min(...all)) * 0.15, Math.max(...all) * 0.02);
  const [low, high] = [Math.min(...all) - margin, Math.max(...all) + margin];
  const x = (date) => 30 + ((Date.parse(date) - start) / (end - start)) * 440;
  const y = (value) => 94 - ((value - low) / (high - low)) * 88;
  const path = shown.map((r, i) => `${i ? 'L' : 'M'}${x(r.date).toFixed(1)} ${y(r.value).toFixed(1)}`).join('');
  const last = shown.at(-1);
  const from = p.ideal_min || low;
  const to = p.ideal_max || high;
  const band = p.ideal_min || p.ideal_max ? `<rect x="30" y="${y(to).toFixed(1)}" width="446" height="${(y(from) - y(to)).toFixed(1)}" fill="#43a047" fill-opacity=".15"/>${p.ideal_min && p.ideal_max ? `<text x="470" y="${(y(from) - 6).toFixed(1)}" font-size="11" fill="var(--okt)" text-anchor="end">${esc(tr(hass, 'ideal_range', { a: fmt(hass, from, from % 1 ? 1 : 0), b: fmt(hass, to, to % 1 ? 1 : 0) }))}</text>` : ''}` : '';
  const months = Array.from({ length: 12 }, (_, i) => new Date(end - (11 - i) * 30.4 * DAY).toISOString().slice(0, 10));
  return `<svg role="img" aria-label="${esc(tr(hass, 'weight'))}" viewBox="0 0 484 116" style="display:block;width:100%;margin-top:6px">${band}<path d="${path}" fill="none" stroke="#1e88e5" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(last.date).toFixed(1)}" cy="${y(last.value).toFixed(1)}" r="5.500" fill="${p.off ? '#f59b00' : '#43a047'}" stroke="var(--tl)" stroke-width="2"/>${months.map((m) => `<text x="${x(m).toFixed(1)}" y="112" font-size="11" fill="var(--mu)" text-anchor="middle">${esc(day(hass, m, { month: 'narrow' }))}</text>`).join('')}</svg>`;
}

const add = (kind, label) => `<button class="ic" type="button" title="${esc(label)}" aria-label="${esc(label)}" ${act('add', kind)}>${icon('plus')}</button>`;

function petView(hass, m, p, ui) {
  const tabs = m.pets.length > 1 ? `<div class="g2">${m.pets.map((o) => `<button class="tl row ${o === p ? 'in tlo' : ''}" style="padding:8px 10px" ${act('pick', o.id)} aria-pressed="${o === p}">${face(o, 40)}<span class="col"><span class="nm">${esc(o.name)}</span><span class="sm">${esc(about(hass, o).join(' · '))}</span></span></button>`).join('')}</div>` : '';
  const urgent = p.dues.filter((d) => d.level !== 'ok').map((d) => {
    const external = d.kind === 'parasites' && p.treatment;
    return `<div class="tl tlo ${d.level} row" style="gap:12px;padding:12px">${disc(KINDS[d.kind], d.level)}<div class="col gr"><span class="nm big">${esc(d.name || kindName(hass, d.kind))}</span><span class="sm">${esc(day(hass, d.date))} · ${esc(when(hass, d.date))}</span></div>${external ? '' : `<button class="bt" type="button" ${act('done', `${d.kind}|${d.name}`)}>${icon('check')}${esc(tr(hass, 'done'))}</button>`}</div>`;
  }).join('');
  const minutes = p.activity && reading(hass, p.activity);
  const share = p.activity_goal ? Math.min(1, (minutes || 0) / p.activity_goal) : 1;
  const ring = `<svg aria-hidden="true" class="ring" width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" stroke="var(--trk)"/><circle cx="30" cy="30" r="24" stroke="#43a047" pathLength="100" stroke-dasharray="${(share * 100).toFixed(1)} 100" transform="rotate(-90 30 30)"/></svg>`;
  const outing = minutes || minutes === 0 ? `<button class="tl row" ${act('more', p.activity)}><span class="dial">${ring}${icon('walk')}</span><span class="col"><span class="nm big">${esc(fmt(hass, minutes))} min</span>${p.activity_goal ? `<span class="sm">${esc(tr(hass, 'of_goal', { n: fmt(hass, p.activity_goal) }))}</span>` : ''}</span></button>` : '';
  const vet = `<div class="tl row" style="gap:10px">${disc('stethoscope', 'na')}<div class="col gr"><span class="nm">${esc(tr(hass, 'vet'))}</span><span class="sm">${esc(p.seen ? tr(hass, 'seen', { d: day(hass, p.seen.date) }) : tr(hass, 'never'))}</span>${p.seen?.next ? `<span class="sm">${esc(tr(hass, 'next_on', { d: day(hass, p.seen.next, { month: 'long', year: 'numeric' }) }))}</span>` : ''}</div>${add('visit', tr(hass, 'visit'))}</div>`;
  const vaccines = p.vaccines.map((r) => `<div class="vr"><span class="nm">${esc(r.name)}</span><span class="sm">${esc(day(hass, r.date, { day: 'numeric', month: 'short', year: 'numeric' }))}</span><span class="row end">${r.next ? pill(when(hass, r.next), levelOf(hass, r.next)) : ''}</span></div>`).join('');
  const due = p.dues.find((d) => d.kind === 'parasites');
  const by = p.treatment && hass.states?.[p.treatment]?.attributes?.friendly_name;
  const treated = [by ? tr(hass, 'followed', { n: by }) : p.treated ? [p.treated.name, day(hass, p.treated.date)].filter(Boolean).join(' · ') : tr(hass, 'never'), due && tr(hass, 'next_on', { d: day(hass, due.date) })].filter(Boolean).join(' · ');
  const log = [...p.records].sort((a, b) => (a.date < b.date ? 1 : -1));
  const lines = log.slice(0, 30).map((r) => `<div class="row" style="gap:10px"><span class="sm" style="width:64px;flex:none">${esc(day(hass, r.date, { day: 'numeric', month: 'short', year: '2-digit' }))}</span><span class="ctx in" style="--mdc-icon-size:18px;display:flex">${icon(KINDS[r.kind] || 'note')}</span><span class="col gr"><span class="nm">${esc(r.kind === 'weight' ? kilos(hass, r.value) : r.name || kindName(hass, r.kind))}</span>${r.note ? `<span class="sm">${esc(r.note)}</span>` : ''}</span>${ui.del === r.id ? `<button class="bt al" type="button" ${act('remove', r.id)}>${esc(tr(hass, 'delete'))}</button>` : `<button class="ic" type="button" aria-label="${esc(tr(hass, 'delete'))}" ${act('ask', r.id)}>${icon('delete-outline')}</button>`}</div>`).join('');
  return `<div class="bod"><button class="lk" ${act('back')}>${icon('chevron-left')}${esc(tr(hass, 'all'))}</button>${tabs}${ui.form ? form(hass, m, ui) : ui.error ? `<div class="tl al ctx" role="alert">${esc(ui.error)}</div>` : ''}${urgent}
    <div class="tl"><div class="row sb"><span class="nm">${esc(tr(hass, 'weight'))}</span><span class="row">${p.weight === undefined ? `<span class="sm">${esc(tr(hass, 'never'))}</span>` : `<span class="nm big">${esc(kilos(hass, p.weight))}</span>${p.off ? tag(gap(hass, p), 'wa') : ''}`}${add('weight', tr(hass, 'weight'))}</span></div>${curve(hass, p)}</div>
    <div class="${outing ? 'g2' : ''}">${outing}${vet}</div>
    <div class="tl" style="padding:10px 12px"><div class="row sb"><span class="nm">${esc(tr(hass, 'vaccines'))}</span><span class="row"><span class="sm">${esc(tr(hass, vaccines ? 'last_next' : 'never'))}</span>${add('vaccine', tr(hass, 'vaccine'))}</span></div>${vaccines}</div>
    <div class="tl row" style="gap:10px">${disc('bug', due ? due.level : 'na')}<div class="col gr"><span class="nm">${esc(tr(hass, 'parasites'))}</span><span class="sm">${esc(treated)}</span></div>${p.treatment ? '' : add('parasites', tr(hass, 'treatment'))}</div>
    ${log.length ? `<div class="tl col" style="gap:10px"><button class="lk sb wide" ${act('log')} aria-expanded="${Boolean(ui.log)}"><span>${esc(tr(hass, 'record'))}</span>${icon(ui.log ? 'chevron-down' : 'chevron-right')}</button>${ui.log ? lines : ''}</div>` : ''}</div>`;
}

/** A line to write: a weight, a visit, a vaccine or a treatment. */
function form(hass, m, ui) {
  const kind = ui.form;
  const field = (name, text, input) => `<label class="col sm"><span>${esc(tr(hass, text))}</span>${input.replace(' ', ` name="${name}" `)}</label>`;
  const pets = `<select required>${m.pets.map((p) => `<option value="${esc(p.id)}"${p.id === ui.open ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select>`;
  const known = [...new Set(m.pets.flatMap((p) => p.records.filter((r) => r.kind === kind && r.name).map((r) => r.name)))];
  const fields = [
    ui.open || m.pets.length < 2 ? '' : field('pet', 'f_pet', pets),
    field('date', 'f_date', `<input type="date" required value="${today(hass)}" max="${today(hass)}">`),
    kind === 'weight' ? field('weight', 'f_weight', '<input type="number" required min="0.01" max="2000" step="0.01" inputmode="decimal">') : field('name', { visit: 'f_visit', vaccine: 'f_vaccine', parasites: 'f_treatment' }[kind], `<input type="text" maxlength="80" list="names"${kind === 'vaccine' ? ' required' : ''}>`),
    kind === 'weight' ? '' : field('next', 'f_next', '<input type="date">'),
    kind === 'visit' ? field('note', 'f_note', '<input type="text" maxlength="200">') : '',
  ].join('');
  const hint = kind === 'vaccine' || kind === 'parasites' ? `<span class="sm">${esc(tr(hass, 'f_next_hint'))}</span>` : '';
  return `<form class="tl tlo in col" data-form="${kind}" style="gap:10px;padding:12px"><span class="row">${disc(KINDS[kind], 'in')}<span class="nm big">${esc(kindName(hass, kind))}</span></span><div class="g2">${fields}</div><datalist id="names">${known.map((n) => `<option value="${esc(n)}"></option>`).join('')}</datalist>${hint}<span class="sm al ctx" role="alert">${esc(ui.error || '')}</span><span class="row end"><button class="bt na" type="button" ${act('cancel')}>${esc(tr(hass, 'cancel'))}</button><button class="bt in" type="submit">${icon('check')}${esc(tr(hass, 'save'))}</button></span></form>`;
}

function cardBody(hass, m, _config, ui) {
  const p = m.pets.find((o) => o.id === ui.open);
  if (p) return petView(hass, m, p, ui);
  const all = m.pets.map((o) => `<button class="tl pet" ${act('open', o.id)}><span class="row" style="gap:12px">${face(o, 56)}<span class="col gr"><span class="nm big">${esc(o.name)}</span><span class="sm">${esc([...about(hass, o), o.weight !== undefined && kilos(hass, o.weight)].filter(Boolean).join(' · '))}</span></span><span class="chev">${icon('chevron-right')}</span></span>${signs(hass, o)}</button>`).join('');
  return `<div class="bod">${ui.form ? form(hass, m, ui) : ''}${all}${upcoming(hass, m.dues)}<div class="row end wrap">${button('add', 'weight', 'plus', tr(hass, 'weight'))}${button('add', 'visit', 'plus', tr(hass, 'visit'))}</div></div>`;
}

function miniBody(hass, m) {
  return `<div class="mi wrap" style="gap:8px 14px">${m.pets.map((p) => `<span class="row">${face(p, 28)}<span class="nm">${esc(p.name)}</span>${soonest(p) ? pill(dueText(hass, soonest(p)), soonest(p).level) : p.off ? pill(gap(hass, p), 'wa') : pill(tr(hass, 'up_to_date'), 'ok')}</span>`).join('')}</div>`;
}

/** Writes or removes a line, then draws again; what went wrong is said in the form. */
async function call(card, service, data, ui) {
  try {
    await card._hass.callService(DOMAIN, service, data);
    card._show(ui);
  } catch (err) {
    const error = err?.message || String(err);
    // In a form, without drawing it again: what was typed stays.
    const said = card._ui.form && card.shadowRoot.querySelector?.('form [role=alert]');
    if (said) said.textContent = error;
    else card._show({ ...card._ui, error });
  }
}

function cardAct(card, name, arg, el) {
  const ui = card._ui;
  const view = ui.open ? { open: ui.open } : {};
  if (name === 'pick') card._show({ open: arg });
  if (name === 'log') card._show({ ...view, log: !ui.log });
  if (name === 'ask') card._show({ ...view, log: true, del: arg });
  if (name === 'cancel') card._show(view);
  if (name === 'add') card._show({ ...view, form: arg });
  if (name === 'remove') return call(card, 'remove', { pet: ui.open, id: arg }, { ...view, log: true });
  if (name === 'done') {
    const [kind, ...rest] = arg.split('|');
    // A weight or a visit has something to say: it is written in the form.
    if (kind === 'weight' || kind === 'visit') card._show({ ...view, form: kind });
    else return call(card, 'log', { pet: ui.open, kind, ...(rest.join('|') ? { name: rest.join('|') } : {}) }, view);
  }
  if (name === 'submit') {
    const values = Object.fromEntries([...new FormData(el)].map(([k, v]) => [k, String(v).trim()]).filter(([, v]) => v));
    const { pets } = cardModel(card._hass, card._config);
    if (values.weight) values.weight = Number(values.weight);
    return call(card, 'log', { pet: ui.open || pets[0]?.id, ...values, kind: arg }, view);
  }
}

const MORE_STYLES = `
  .big { font-size: 16px; line-height: 20px; } button.pet { display: flex; flex-direction: column; gap: 10px; padding: 12px; }
  .signs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; } .signs .col { align-items: center; gap: 4px; text-align: center; }
  .steps { position: relative; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; margin-top: 8px; } .steps::before { content: ''; position: absolute; left: 8px; right: 8px; top: 33px; height: 4px; border-radius: 2px; background: var(--trk); }
  .steps .col { position: relative; align-items: center; text-align: center; gap: 4px; } .steps i { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; color: #fff; box-shadow: 0 0 0 3px var(--tl); --mdc-icon-size: 18px; }
  .dial { position: relative; flex: none; display: grid; place-items: center; width: 60px; height: 60px; --mdc-icon-size: 24px; } .ring { position: absolute; inset: 0; } .ring circle { fill: none; stroke-width: 7; }
  .vr { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 8px; align-items: center; padding: 9px 0; border-top: 1px solid var(--dv); } .vr:first-of-type { margin-top: 8px; }
  .ic { all: unset; flex: none; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: var(--mu); --mdc-icon-size: 20px; } .ic:hover { background: var(--trk); color: var(--tx); }
  .wide { box-sizing: border-box; width: 100%; justify-content: space-between; } [role=alert]:empty { display: none; } form .g2 { align-items: end; } label { gap: 4px; } input, select { box-sizing: border-box; width: 100%; min-width: 0; height: 38px; padding: 0 10px; border: 1px solid var(--dv); border-radius: 8px; background: var(--card-background-color, #fff); color: var(--tx); font: inherit; font-size: 16px; } .dk :is(input, select) { color-scheme: dark; }
  @container (max-width: 290px) { .signs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .scene :is(.dog, .cat) { display: none; } .f-dog .scene .dog, .f-cat .scene .cat { display: inline; } .tail { transform-origin: -17px -6px; } .f-wag .scene .tail { animation: wag .6s ease-in-out infinite; } @keyframes wag { 50% { transform: rotate(24deg); } }
`;

// ── Illustration ─────────────────────────────────────────────────────────────
// The header's scene in a 520 × 80 box and its strip of ground; `.n` shows at night only, `.d` by day only, and `.f-…` with
// a flag of the model (MORE_STYLES).
const SCENE = `<g transform="translate(268 8) scale(0.9)" fill="#fff" fill-opacity="0.9"><circle cx="8" cy="9" r="6"/><circle cx="17" cy="6" r="8"/><circle cx="27" cy="9" r="6"/><rect x="6" y="8" width="23" height="7" rx="3.5"/></g><g transform="translate(470 5) scale(0.7)" fill="#fff" fill-opacity="0.9"><circle cx="8" cy="9" r="6"/><circle cx="17" cy="6" r="8"/><circle cx="27" cy="9" r="6"/><rect x="6" y="8" width="23" height="7" rx="3.5"/></g><path d="M180 80Q270 54 350 66T520 58V80Z" fill="#b7dba5"/><g transform="translate(262 80) scale(1)"><path d="M-1.5 0L-1-12H1L1.5 0Z" fill="#7a5638"/><circle cx="0" cy="-18" r="9" fill="#4f9a5b"/><circle cx="-6" cy="-13" r="6" fill="#458c51"/><circle cx="6" cy="-14" r="6.5" fill="#5dab69"/></g><path d="M276 80V56L281 51L286 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M290 80V56L295 51L300 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M304 80V56L309 51L314 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M318 80V56L323 51L328 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M332 80V56L337 51L342 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M346 80V56L351 51L356 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M360 80V56L365 51L370 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M374 80V56L379 51L384 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M388 80V56L393 51L398 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M402 80V56L407 51L412 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M416 80V56L421 51L426 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M430 80V56L435 51L440 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M444 80V56L449 51L454 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M458 80V56L463 51L468 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M472 80V56L477 51L482 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M486 80V56L491 51L496 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M500 80V56L505 51L510 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M514 80V56L519 51L524 56V80Z" fill="#fbfaf4" stroke="#d6d2c2" stroke-width=".8"/><path d="M274 62H522M274 73H522" stroke="#e4e0d0" stroke-width="2.500"/><g class="dog"><g transform="translate(326 80)"><rect x="-19" y="-20" width="38" height="20" fill="#c7763f"/><path d="M-19-13H19M-19-7H19" stroke="#a85f2e"/><path d="M-24-18L0-37L24-18Z" fill="#3f6f94"/><path d="M-8 0V-9A8 8 0 0 1 8-9V0Z" fill="#3a2517"/></g><g transform="translate(382 80) scale(0.98)"><path class="tail" d="M-17-6Q-26-14-23-22" stroke="#b9793f" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M-16 0V-9Q-17-24-4-26L6-30L12-14V0H6V-9L1-7V0H-5V-6H-10V0Z" fill="#c98a4d"/><path d="M6-28L12-14V0H8V-12Z" fill="#b9793f" fill-opacity=".55"/><circle cx="7" cy="-35" r="9.500" fill="#c98a4d"/><path d="M12-38Q22-36 21-31Q19-28 11-29Z" fill="#e3b27c"/><circle cx="20.500" cy="-34" r="2" fill="#2b2320"/><path d="M1-43Q-6-42-5-29Q0-28 3-37Z" fill="#8a5427"/><circle cx="10" cy="-37" r="1.400" fill="#2b2320"/><path d="M0-27L11-24" stroke="#d23a2d" stroke-width="3" stroke-linecap="round"/><circle cx="8" cy="-22" r="2" fill="#f2c94c"/></g><circle cx="352" cy="75" r="5" fill="#d5e84b"/><path d="M348 73Q352 76 356 73" stroke="#fff" fill="none"/></g><g class="cat"><g transform="translate(468 80) scale(-1 1)"><path d="M-11-3Q-22-3-20-14Q-19-19-15-18" stroke="#555f69" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M-12 0Q-14-19 1-20L9-20Q11-8 9 0Z" fill="#6b7681"/><path d="M3 0V-10M8 0H3" stroke="#555f69" stroke-width="1.200"/><circle cx="5" cy="-25" r="7.500" fill="#6b7681"/><path d="M-2-28L-2-36L4-32ZM6-32L12-36L12-27Z" fill="#6b7681"/><path d="M-.5-30.500V-33.500L2-31.500ZM8.500-31.500L10.700-33.500V-30Z" fill="#e8a9a0"/><circle cx="3" cy="-25.500" r="1.200" fill="#d8ef7a"/><circle cx="8.500" cy="-25.500" r="1.200" fill="#d8ef7a"/><path d="M5-22.500H7L6-21.500Z" fill="#e8a9a0"/><path d="M4-6Q8-12 9-3V0H4Z" fill="#f2f4f5"/></g></g><g transform="translate(422 80)"><path d="M-11 0L-8-8H8L11 0Z" fill="#d23a2d"/><ellipse cx="0" cy="-8" rx="8" ry="2" fill="#8a5427"/></g><g transform="translate(504 80)"><rect x="-10" y="-15" width="20" height="15" rx="3" fill="#fff" stroke="#9fb0bc"/><path d="M-4-15V-19H4V-15" fill="none" stroke="#6c7b86" stroke-width="2"/><path d="M0-12V-3M-4.500-7.500H4.500" stroke="#d23a2d" stroke-width="3"/></g>`;
const GROUND = `<rect y="80" width="520" height="10" fill="#6fae58"/><path d="M4 82L6 78L8 82Z" fill="#6fae58"/><path d="M17 82L19 78L21 82Z" fill="#6fae58"/><path d="M30 82L32 78L34 82Z" fill="#6fae58"/><path d="M43 82L45 78L47 82Z" fill="#6fae58"/><path d="M56 82L58 78L60 82Z" fill="#6fae58"/><path d="M69 82L71 78L73 82Z" fill="#6fae58"/><path d="M82 82L84 78L86 82Z" fill="#6fae58"/><path d="M95 82L97 78L99 82Z" fill="#6fae58"/><path d="M108 82L110 78L112 82Z" fill="#6fae58"/><path d="M121 82L123 78L125 82Z" fill="#6fae58"/><path d="M134 82L136 78L138 82Z" fill="#6fae58"/><path d="M147 82L149 78L151 82Z" fill="#6fae58"/><path d="M160 82L162 78L164 82Z" fill="#6fae58"/><path d="M173 82L175 78L177 82Z" fill="#6fae58"/><path d="M186 82L188 78L190 82Z" fill="#6fae58"/><path d="M199 82L201 78L203 82Z" fill="#6fae58"/><path d="M212 82L214 78L216 82Z" fill="#6fae58"/><path d="M225 82L227 78L229 82Z" fill="#6fae58"/><path d="M238 82L240 78L242 82Z" fill="#6fae58"/><path d="M251 82L253 78L255 82Z" fill="#6fae58"/><path d="M264 82L266 78L268 82Z" fill="#6fae58"/><path d="M277 82L279 78L281 82Z" fill="#6fae58"/><path d="M290 82L292 78L294 82Z" fill="#6fae58"/><path d="M303 82L305 78L307 82Z" fill="#6fae58"/><path d="M316 82L318 78L320 82Z" fill="#6fae58"/><path d="M329 82L331 78L333 82Z" fill="#6fae58"/><path d="M342 82L344 78L346 82Z" fill="#6fae58"/><path d="M355 82L357 78L359 82Z" fill="#6fae58"/><path d="M368 82L370 78L372 82Z" fill="#6fae58"/><path d="M381 82L383 78L385 82Z" fill="#6fae58"/><path d="M394 82L396 78L398 82Z" fill="#6fae58"/><path d="M407 82L409 78L411 82Z" fill="#6fae58"/><path d="M420 82L422 78L424 82Z" fill="#6fae58"/><path d="M433 82L435 78L437 82Z" fill="#6fae58"/><path d="M446 82L448 78L450 82Z" fill="#6fae58"/><path d="M459 82L461 78L463 82Z" fill="#6fae58"/><path d="M472 82L474 78L476 82Z" fill="#6fae58"/><path d="M485 82L487 78L489 82Z" fill="#6fae58"/><path d="M498 82L500 78L502 82Z" fill="#6fae58"/><path d="M511 82L513 78L515 82Z" fill="#6fae58"/><rect y="87" width="520" height="3" fill="#8a6440"/>`;

// ── Header pill ──────────────────────────────────────────────────────────────
// The status pill's place, decided by measurement after each render and each new width (the same rule on every card): on
// the title row, right after the title, only when the whole title and the pill's whole label fit there; otherwise on its
// own line under the subtitle. When the label is still cut there, or the text leaves the banner, the pill keeps its dot
// alone (its label stays in title and aria-label).
const textWidth = (el) => {
  let w = 0;
  try {
    const range = el.ownerDocument.createRange();
    range.selectNodeContents(el);
    w = range.getBoundingClientRect().width;
  } catch {
    // No range (an old engine): the box's measures below.
  }
  return Math.max(w, el.scrollWidth > el.clientWidth ? el.scrollWidth : el.getBoundingClientRect().width);
};
const placePill = (head, row, ground) => {
  if (!head) return;
  head.removeAttribute('data-wrap');
  head.removeAttribute('data-dot');
  const chip = row.querySelector(':scope > .bpill');
  const text = chip?.querySelector('.bpt');
  if (!text?.getBoundingClientRect || text.getBoundingClientRect().width <= 1) return;
  const name = row.querySelector('.title');
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
  const title = name ? textWidth(name) + gap : 0;
  if (title + chip.getBoundingClientRect().width <= row.getBoundingClientRect().width + 0.05) return;
  head.setAttribute('data-wrap', '');
  const box = row.parentElement.getBoundingClientRect();
  const frame = head.getBoundingClientRect();
  const out = ground && (box.bottom > ground.getBoundingClientRect().top + 0.5 || box.top < frame.top - 0.5);
  if (textWidth(text) > text.getBoundingClientRect().width + 0.05 || out) {
    head.removeAttribute('data-wrap');
    head.setAttribute('data-dot', '');
  }
};

// ── In-place redraw ──
// Home Assistant sets `hass` on every state change of the house. Rewriting the card's whole content then (innerHTML)
// replaces every node: <ha-icon> comes back empty until its own update, the animations start over, the scroll of an
// inner list goes back to the top, a hover or a focus is lost. rcMorph brings the nodes in place in line with the new
// markup instead: same node, text and attributes updated; an item is matched by its key (data-id, data-entity,
// data-key, data-area, data-scene, data-k), the rest by position and tag. What the card's script adds itself after
// drawing is kept: the nodes marked data-rc-own, left where it put them.
const rcIsOwn = (n) => n?.nodeType === 1 && n.hasAttribute("data-rc-own");
const RC_KEYS = ["data-id", "data-entity", "data-key", "data-area", "data-scene", "data-k"];
const rcKeyOf = (n) => {
  if (n.nodeType !== 1) return null;
  for (const k of RC_KEYS) {
    const v = n.getAttribute(k);
    if (v != null) return `${k}=${v}`;
  }
  return null;
};

// A listener of a drawn node. The card binds its nodes again after each drawing: a node kept in place first loses the
// listeners of the drawing before (rcUnbind), or one tap would run them all.
const rcOn = (el, type, listener, options) => {
  if (!el) return;
  (el.rcBound ??= []).push([type, listener, options]);
  el.addEventListener(type, listener, options);
};
const rcUnbind = (el) => {
  for (const bound of el.rcBound || []) el.removeEventListener(...bound);
  el.rcBound = undefined;
};

// A form control shows the value of the new markup, but a text being typed is left alone.
const rcSyncControl = (a, b) => {
  if (a.nodeName === "SELECT") {
    if (a.value !== b.value) a.value = b.value;
  } else if (a.nodeName === "INPUT" || a.nodeName === "TEXTAREA") {
    if (a.type === "checkbox" || a.type === "radio") a.checked = b.checked;
    else if (a.value !== b.value && (a.type === "range" || a.getRootNode().activeElement !== a)) a.value = b.value;
  }
};

const rcPatchNode = (a, b) => {
  if (a.nodeType !== 1) {
    if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue;
    return;
  }
  rcUnbind(a);
  for (const { name, value } of b.attributes) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  // A custom element drawn empty fills itself: what it holds is its own.
  if (b.childNodes.length || !a.localName.includes("-")) rcMorphChildren(a, b);
  rcSyncControl(a, b);
};

// A key only counts when it is unique among the siblings (three buttons of one device share its data-entity): the
// others are matched by position and tag.
const rcUniqueKeys = (nodes) => {
  const seen = new Map();
  const name = (n) => {
    const k = rcKeyOf(n);
    return k == null ? null : `${n.nodeName}|${k}`;
  };
  for (const n of nodes) seen.set(name(n), (seen.get(name(n)) ?? 0) + 1);
  return (n) => (seen.get(name(n)) === 1 ? name(n) : null);
};

const rcMorphChildren = (from, to) => {
  const old = [...from.childNodes].filter((n) => !rcIsOwn(n));
  const fresh = [...to.childNodes];
  const oldKey = rcUniqueKeys(old);
  const newKey = rcUniqueKeys(fresh);
  const keyed = new Map(old.map((n) => [oldKey(n), n]));
  const used = new Set();
  let cursor = 0;
  let prev = null;
  for (const n of fresh) {
    const k = newKey(n);
    let match = k == null ? null : keyed.get(k);
    if (k == null) {
      while (cursor < old.length && (used.has(old[cursor]) || oldKey(old[cursor]) != null)) cursor++;
      if (old[cursor]?.nodeName === n.nodeName) match = old[cursor++];
    }
    if (match) {
      used.add(match);
      rcPatchNode(match, n);
    } else match = n;
    // Where it goes: right after the previous node, the card's own nodes staying where they are.
    let ref = prev ? prev.nextSibling : from.firstChild;
    while (rcIsOwn(ref)) ref = ref.nextSibling;
    if (ref !== match) from.insertBefore(match, ref);
    prev = match;
  }
  for (const n of old) if (!used.has(n) && n.parentNode === from) n.remove();
};

// `el`'s content brought in line with `html`, in place (see above); a plain rewrite where there is no DOM to morph.
const rcMorph = (el, html) => {
  const next = document.createElement("template");
  if (!el.childNodes || !next.content) {
    el.innerHTML = html;
    return;
  }
  next.innerHTML = html;
  rcMorphChildren(el, next.content);
};

// ── Card ─────────────────────────────────────────────────────────────────────
class PetHealthCard extends HTMLElement {
  static mini = false;

  static getConfigElement() {
    return document.createElement('pet-health-card-editor');
  }

  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    // What is open in the card: nothing to start with.
    this._ui = {};
    this._onOutside = (event) => {
      if (event.composedPath().includes(this) || (!this._zoomed && !Object.keys(this._ui).length)) return;
      this._fold();
    };
    this._onKey = (event) => {
      if (event.key === 'Escape' && Object.keys(this._ui).length) this._show({});
    };
  }

  setConfig(config) {
    this._config = { ...config };
    this._draw();
  }

  set hass(hass) {
    const before = this._hass;
    this._hass = hass;
    // Home Assistant sends every state of the home: only the ones the card shows are looked at.
    const same = before && this._ids && ['entities', 'devices', 'themes', 'locale', 'language', 'config', 'user'].every((key) => before[key] === hass[key]);
    if (same && this._ids.every((id) => before.states?.[id] === hass.states?.[id])) return;
    this._render();
  }

  getCardSize() {
    return this._compact ? 3 : 9;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  connectedCallback() {
    document.addEventListener('click', this._onOutside);
    window.addEventListener?.('keydown', this._onKey);
    // The times shown ("in 9 days", "2 hours ago") move on.
    this._clock = setInterval(() => this._hass && this._render(), 60000);
    // The page's font can come after the first drawing: the title is wider with it, the pill is placed again.
    this._onFonts ??= () => this._fitPill();
    document.fonts?.addEventListener?.('loadingdone', this._onFonts);
    if (typeof ResizeObserver !== 'function') return;
    this._resize ??= new ResizeObserver((entries) => {
      const { width } = entries.at(-1).contentRect;
      if (width === this._width) return;
      this._width = width;
      cancelAnimationFrame(this._frame);
      this._frame = requestAnimationFrame(() => this._fitPill());
    });
    this._resize.observe(this);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this._onOutside);
    window.removeEventListener?.('keydown', this._onKey);
    document.fonts?.removeEventListener?.('loadingdone', this._onFonts);
    clearInterval(this._clock);
    this._resize?.disconnect();
    this._width = undefined;
    this._fold();
  }

  get _compact() {
    return this.constructor.mini && !this._zoomed;
  }

  _fold() {
    this._zoomed = false;
    this._show({});
  }

  /** Opens something in the card (`{}`: nothing). */
  _show(ui) {
    this._ui = ui;
    this._draw();
  }

  _night() {
    const theme = this._config.illustration_theme;
    return theme === 'night' || (theme !== 'day' && Boolean(this._hass.themes?.darkMode));
  }

  // After a drawing: Home Assistant's ha-card draws itself a moment after it is created, nothing has a size before.
  _fitDrawn() {
    const drawn = this.shadowRoot.querySelector?.('ha-card')?.updateComplete;
    if (drawn?.then) drawn.then(() => this._fitPill());
    else this._fitPill();
  }

  _fitPill() {
    for (const banner of this.shadowRoot.querySelectorAll?.('.banner') || []) placePill(banner, banner.querySelector('.trow'), banner.querySelector('.gnd'));
  }

  _draw() {
    this._sig = null;
    this._render();
  }

  // Writes the card in place (see rcMorph): the nodes stay, so the page keeps its scroll position, the card its
  // animations and its focus.
  _fill(html) {
    rcMorph(this.shadowRoot, html);
  }

  _render() {
    // A form being filled is not drawn again under the fingers.
    if (!this._config || !this._hass || (this._ui.form && this._sig)) return;
    const hass = this._hass;
    const model = cardModel(hass, this._config);
    this._ids = model.ids;
    const night = this._night();
    const dark = Boolean(hass.themes?.darkMode);
    const body = this._compact ? miniBody(hass, model, this._config) : model.empty ? `<div class="bod"><div class="hint">${esc(tr(hass, 'none'))}</div></div>` : cardBody(hass, model, this._config, this._ui);
    const html = `<style>${STYLES}</style><ha-card class="${dark ? 'dk' : 'lt'}">${this._banner(model, night)}${body}</ha-card>`;
    if (html === this._sig) return;
    this._sig = html;
    const active = this.shadowRoot.activeElement?.dataset?.k;
    this._fill(html);
    this._bind(active);
    this._fitDrawn();
  }

  _banner(model, night) {
    const hass = this._hass;
    const name = this._config.title || model.title || tr(hass, 'title');
    const label = esc(tr(hass, this._zoomed ? 'collapse' : 'expand'));
    const zoom = this.constructor.mini ? `<button class="zoom" title="${label}" aria-label="${label}" aria-expanded="${Boolean(this._zoomed)}" data-k="zoom">${icon(this._zoomed ? 'arrow-collapse' : 'arrow-expand')}</button>` : '';
    return `<div class="banner ${model.level}${night ? ' night' : ''}${(model.flags || []).map((flag) => ` f-${flag}`).join('')}"><svg class="scene" viewBox="0 0 520 80" aria-hidden="true">${SCENE}</svg><svg class="gnd" viewBox="0 0 520 10" aria-hidden="true">${[0, -520, -1040].map((x) => `<g transform="translate(${x} -80)">${GROUND}</g>`).join('')}</svg>
      <div class="head"><div class="badge">${icon(BADGE)}</div><div class="tt"><div class="trow"><div class="title">${esc(name)}</div><span class="bpill" title="${esc(model.status)}" aria-label="${esc(model.status)}"><span class="bdot"></span><span class="bpt">${esc(model.status)}</span></span></div>${model.sub ? `<div class="subt" title="${esc(model.sub)}">${esc(model.sub)}</div>` : ''}</div></div>${zoom}</div>`;
  }

  _bind(active) {
    const root = this.shadowRoot;
    for (const el of root.querySelectorAll?.('[data-act]') || []) rcOn(el, 'click', (event) => this._act(el.dataset.act, el.dataset.arg, el, event));
    rcOn(root.querySelector?.('.zoom'), 'click', () => {
      this._zoomed = !this._zoomed;
      this._show({});
    });
    rcOn(root.querySelector?.('form'), 'submit', (event) => {
      event.preventDefault();
      this._act('submit', event.target.dataset.form, event.target, event);
    });
    if (active) root.querySelector?.(`[data-k="${CSS.escape(active)}"]`)?.focus({ preventScroll: true });
  }

  _act(name, arg, el, event) {
    if (name === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: arg } }));
    else if (name === 'back') this._show({});
    else if (name === 'open') this._show(this._ui.open === arg ? {} : { open: arg });
    else cardAct(this, name, arg, el, event);
  }
}

class PetHealthMiniCard extends PetHealthCard {
  static mini = true;
}

// ── Editor ───────────────────────────────────────────────────────────────────
class PetHealthCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  _update() {
    const hass = this._hass;
    if (!hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (field) => tr(this._hass, `ed_${field.name}`);
      this._form.addEventListener('value-changed', (event) => {
        const config = { ...event.detail.value };
        // A minimal YAML: nothing empty, nothing left at its default.
        for (const [key, value] of Object.entries(config)) if (value === '' || value == null || DEFAULTS[key] === value) delete config[key];
        this.dispatchEvent(new CustomEvent('config-changed', { bubbles: true, composed: true, detail: { config } }));
      });
      this.appendChild(this._form);
    }
    const themes = ['auto', 'day', 'night'].map((value) => ({ value, label: tr(hass, `ed_${value}`) }));
    this._form.hass = hass;
    this._form.schema = [
      ...editorFields(hass),
      { name: 'title', selector: { text: {} } },
      { name: 'illustration_theme', selector: { select: { mode: 'dropdown', options: themes } } },
      { name: 'animations', selector: { boolean: {} } },
    ];
    this._form.data = { ...DEFAULTS, ...this._config };
  }
}

// ── Styles ───────────────────────────────────────────────────────────────────
const STYLES = `
  :host { display: block; min-width: 0; }
  :host::before { content: ""; display: grid; grid-template-columns: minmax(0, 400px); height: 0; }
  ha-card { overflow: hidden; container-type: inline-size; position: relative; --tl: var(--secondary-background-color, #f1f1f1); --tx: var(--primary-text-color, #212121); --mu: var(--secondary-text-color, #5c6166); --dv: var(--divider-color, rgba(127,127,127,.25)); --trk: color-mix(in srgb, var(--tx) 18%, transparent); color: var(--tx); }
  .lt { --okt: #1f6b2c; --wat: #805000; --alt: #a3241b; --int: #0b5c93; } .dk { --okt: #8fd79a; --wat: #ffcb6b; --alt: #ff9c92; --int: #8cc8f5; }
  .ok { --c: #43a047; --ct: var(--okt); } .wa { --c: #f59b00; --ct: var(--wat); } .al { --c: #db4437; --ct: var(--alt); } .in { --c: #1e88e5; --ct: var(--int); } .na { --c: #8d9399; --ct: var(--mu); }
  button { font: inherit; color: inherit; }
  .bod { padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .row { display: flex; align-items: center; gap: 8px; min-width: 0; } .wrap { flex-wrap: wrap; } .sb { justify-content: space-between; } .end { justify-content: flex-end; }
  .col { display: flex; flex-direction: column; min-width: 0; } .gr { flex: 1 1 auto; }
  .g2, .g3 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } .g3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .tl { background: var(--tl); border-radius: 10px; padding: 10px; min-width: 0; box-sizing: border-box; }
  button.tl { all: unset; box-sizing: border-box; background: var(--tl); border-radius: 10px; padding: 10px; min-width: 0; cursor: pointer; }
  button.tl.row { display: flex; align-items: center; gap: 10px; width: 100%; }
  button.tl:hover { background: color-mix(in srgb, var(--c, #1e88e5) 10%, var(--tl)); }
  .tlo, button.tlo { box-shadow: inset 0 0 0 1.5px var(--c); background: color-mix(in srgb, var(--c) 9%, var(--tl)); }
  .ci { position: relative; flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--c) 17%, transparent); color: var(--ct); --mdc-icon-size: 22px; }
  .ci > b { position: absolute; right: -1px; bottom: -1px; width: 10px; height: 10px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--tl); }
  .nm { font-size: 14px; font-weight: 500; line-height: 18px; overflow-wrap: anywhere; } .sm { font-size: 12px; line-height: 16px; color: var(--mu); overflow-wrap: anywhere; }
  .bg { font-size: 22px; font-weight: 700; line-height: 26px; } .xl { font-size: 38px; font-weight: 700; line-height: 42px; }
  .ctx { color: var(--ct); } .sec { font-size: 12px; font-weight: 500; color: var(--mu); padding: 4px 2px 0; }
  .hint { border-radius: 10px; padding: 10px 12px; background: var(--tl); font-size: 13px; color: var(--mu); }
  .pl { flex: none; display: inline-flex; align-items: center; gap: 5px; box-sizing: border-box; max-width: 100%; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--ct); }
  .pl > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; } .pl i, .dt { flex: none; display: block; width: 7px; height: 7px; border-radius: 50%; background: var(--c); }
  .bt { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: 1px solid color-mix(in srgb, var(--c) 60%, var(--dv)); background: none; color: var(--ct); border-radius: 18px; padding: 7px 13px; font-size: 13px; font-weight: 500; line-height: 16px; cursor: pointer; text-decoration: none; --mdc-icon-size: 16px; }
  .bt:hover { background: color-mix(in srgb, var(--c) 10%, transparent); }
  .lk { all: unset; display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 14px; font-weight: 500; --mdc-icon-size: 22px; }
  :is(button, a, input, select):focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; }
  .chev { flex: none; color: var(--mu); --mdc-icon-size: 20px; }
  svg text { font-family: inherit; }
  .mi { padding: 10px 12px; display: flex; align-items: center; gap: 10px; min-width: 0; } .mi:empty { display: none; }
  /* Illustrated header: 90 px, a 10 px strip of ground at the bottom. */
  .banner { position: relative; height: 90px; overflow: hidden; background: linear-gradient(#d6ecfa, #eef7e6); --bt: #10273b; --bs: #33495c; --ic: color-mix(in srgb, var(--c) 80%, #10273b); --sw: 240px; --sc: 1; }
  .banner.night { background: linear-gradient(#0f1a33, #22384a); --bt: #fff; --bs: #d5dde6; --ic: color-mix(in srgb, var(--c) 60%, #fff); }
  .scene { position: absolute; right: 0; bottom: 10px; width: 520px; height: 80px; overflow: visible; transform: scale(var(--sc)); transform-origin: 100% 100%; }
  .gnd { position: absolute; right: 0; bottom: 0; width: 520px; height: 10px; overflow: visible; }
  .night :is(.scene, .gnd) { filter: brightness(.62) saturate(.9); }
  .banner .n { display: none; } .night .n { display: inline; } .night .d { display: none; }
  .head { position: relative; z-index: 1; height: 80px; box-sizing: border-box; display: flex; align-items: center; gap: 10px; padding: 0 var(--sw) 0 12px; }
  .badge { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--ic); background: rgba(255,255,255,.72); box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); --mdc-icon-size: 24px; }
  .night .badge { background: rgba(10,18,32,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
  .tt { flex: 1 1 0; min-width: 5ch; display: flex; flex-direction: column; }
  .trow { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .title { flex: 0 1 auto; min-width: 0; font-size: 16px; font-weight: 500; line-height: 20px; color: var(--bt); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .subt { font-size: 12px; line-height: 16px; color: var(--bs); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bpill { flex: none; display: inline-flex; align-items: center; gap: 4px; box-sizing: border-box; overflow: hidden; white-space: nowrap; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; background: rgba(255,255,255,.8); color: #10273b; }
  .night .bpill { background: rgba(8,18,38,.6); color: #fff; }
  .bdot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
  .bpt { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  [data-wrap] .trow { display: contents; }
  [data-wrap] .bpill { order: 9; align-self: flex-start; max-width: 100%; margin-top: 3px; }
  [data-dot] .bpill { padding: 0; background: none; }
  [data-dot] .bpt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .zoom { all: unset; position: absolute; z-index: 2; top: 6px; right: 6px; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: #33506b; background: rgba(255,255,255,.78); --mdc-icon-size: 16px; }
  .night .zoom { color: #fff; background: rgba(8,18,38,.6); }
  @container (max-width: 500px) { .banner { --sw: 192px; --sc: .8; } }
  @container (max-width: 400px) { .banner { --sw: 150px; --sc: .62; } .xl { font-size: 30px; line-height: 34px; } }
  @container (max-width: 330px) { .banner { --sw: 104px; --sc: .43; } .g3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @container (max-width: 250px) { .banner { --sw: 8px; } .banner > .scene { display: none; } .g2, .g3 { grid-template-columns: minmax(0, 1fr); } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
${MORE_STYLES}`;

// ── Registration ─────────────────────────────────────────────────────────────
// `animations: false` stops everything that moves in one card: what the system's reduced motion setting does, for that card
// alone. Its style sheet stays on the card's shadow root whatever the card draws in it.
const PL_STILL = `
  :host, *, *::before, *::after { animation: none !important; transition: none !important; }
`;
let plStillSheet = null;
const plStill = (card) => {
  const root = card.shadowRoot;
  if (!root?.adoptedStyleSheets || !!card._plStill === root.adoptedStyleSheets.includes(plStillSheet)) return;
  if (!plStillSheet) {
    plStillSheet = new CSSStyleSheet();
    plStillSheet.replaceSync(PL_STILL);
  }
  const others = root.adoptedStyleSheets.filter((sheet) => sheet !== plStillSheet);
  root.adoptedStyleSheets = card._plStill ? [...others, plStillSheet] : others;
};

// ── Card picker: light previews ──────────────────────────────────────────────
// Home Assistant's card picker builds a live preview of every card registered with `preview: true`, all at once and
// with no lazy loading. A preview here is drawn only once it scrolls into view: the picker calls getStubConfig() right
// before it creates the preview, which marks the next instance of that card; once connected under <hui-card-picker>,
// that instance holds Home Assistant's state (no render, no history, no animation) until it is visible. Anywhere else
// (a dashboard, the card editor) the card behaves as before. Editors and other elements are defined unchanged.
function pickerDefine(tag, Card, options) {
  const isCard = !tag.endsWith('-editor') && (typeof Card.getStubConfig === 'function' || typeof Card.getConfigElement === 'function');
  if (!isCard || typeof IntersectionObserver !== 'function') return customElements.define(tag, Card, options);
  let marks = [];
  const lazy = class extends Card {
    static getStubConfig(...args) {
      marks.push(Date.now());
      return Card.getStubConfig ? Card.getStubConfig(...args) : {};
    }

    constructor() {
      super();
      const now = Date.now();
      marks = marks.filter((t) => now - t < 5000);
      if (marks.length) {
        marks.shift();
        this._plHold = true;
      }
    }

    setConfig(config) {
      this._plStill = config?.animations === false;
      super.setConfig(config);
      plStill(this);
    }

    // For a card that only makes its shadow root on its first drawing.
    attachShadow(init) {
      const root = super.attachShadow(init);
      plStill(this);
      return root;
    }

    set hass(hass) {
      if (this._plHold) this._plHass = hass;
      else super.hass = hass;
    }

    get hass() {
      return this._plHold ? this._plHass : super.hass;
    }

    connectedCallback() {
      if (!this._plHold) return super.connectedCallback?.();
      if (this.getRootNode()?.host?.localName !== 'hui-card-picker') return this._plRelease();
      if (this._plIo) return;
      // A custom element is inline until its styles arrive: a block of a card's height keeps the cells apart, so
      // that only the previews actually on screen intersect.
      this.style.display = 'block';
      this.style.minHeight = '120px';
      this._plIo = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && this._plRelease(), {
        rootMargin: '200px',
      });
      this._plIo.observe(this);
    }

    disconnectedCallback() {
      if (this._plHold) return;
      super.disconnectedCallback?.();
    }

    _plRelease() {
      this._plIo?.disconnect();
      this._plIo = null;
      this._plHold = false;
      this.style.display = '';
      this.style.minHeight = '';
      if (this._plHass !== undefined) super.hass = this._plHass;
      this._plHass = undefined;
      if (this.isConnected) super.connectedCallback?.();
    }
  };
  return customElements.define(tag, lazy, options);
}

function register(type, Card, name, description) {
  if (customElements.get(type)) return;
  pickerDefine(type, Card);
  window.customCards = window.customCards || [];
  window.customCards.push({ type, name, description, preview: true, documentationURL: 'https://github.com/juju35/ha-pet-health' });
}
register('pet-health-card', PetHealthCard, 'Pet Health Card', 'The health of your pets: vaccines, weight, parasites, visits and what comes next');
register('pet-health-mini-card', PetHealthMiniCard, 'Pet Health Mini Card', 'What each pet needs next, with a zoom to the full card');
if (!customElements.get('pet-health-card-editor')) customElements.define('pet-health-card-editor', PetHealthCardEditor);
console.info(`%c PET-HEALTH-CARD %c v${PET_HEALTH_CARD_VERSION} `, 'background:#8a5a2b;color:#fff;font-weight:700', '');
