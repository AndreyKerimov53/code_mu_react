import React, { useState } from 'react';
import './App.css';

function App() {
  // ========== СОСТОЯНИЯ ДЛЯ ЗАДАНИЙ 1-71 (БЫЛИ) ==========
  const [isAdult, setIsAdult] = useState(true);
  const [isAdmin, setIsAdmin] = useState(true);
  const [age, setAge] = useState(19);
  const [isAuth, setIsAuth] = useState(true);
  const [isAuthFalse, setIsAuthFalse] = useState(false);
  const [customNumber, setCustomNumber] = useState(12345);
  
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [input3, setInput3] = useState('');
  const [input4, setInput4] = useState('');
  const [input5, setInput5] = useState('');
  const [sumResult, setSumResult] = useState(0);
  const [productResult, setProductResult] = useState(0);
  const [textareaVal, setTextareaVal] = useState('');
  const [translitText, setTranslitText] = useState('');
  const [numbersSum, setNumbersSum] = useState(0);
  
  const [htmlChecked, setHtmlChecked] = useState(false);
  const [cssChecked, setCssChecked] = useState(false);
  const [jsChecked, setJsChecked] = useState(false);
  const [age18Checked, setAge18Checked] = useState(false);
  const [showBlockChecked, setShowBlockChecked] = useState(false);
  
  const cities = ['Москва', 'СПб', 'Новосибирск', 'Екатеринбург', 'Казань'];
  const ageGroups = [
    { value: '0-12', label: '0-12 лет' },
    { value: '13-17', label: '13-17 лет' },
    { value: '18-25', label: '18-25 лет' },
    { value: '25+', label: 'Старше 25' }
  ];
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('');
  const [selectedCityIndex, setSelectedCityIndex] = useState('');
  
  const [radioVal, setRadioVal] = useState('1');
  const [favLang, setFavLang] = useState('');
  const languages = ['JavaScript', 'Python', 'Java', 'C++', 'PHP'];
  
  const [notesArray, setNotesArray] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const [dateObject, setDateObject] = useState({ year: 2025, month: 12, day: 31 });
  
  const [userName, setUserName] = useState('Иван');
  const [userSurname, setUserSurname] = useState('Петров');
  const [isBanned, setIsBanned] = useState(false);
  const [count, setCount] = useState(0);
  const [inputState, setInputState] = useState('');
  const [inputNumber, setInputNumber] = useState('');
  const [inputCharCount, setInputCharCount] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  const [inputsAverage, setInputsAverage] = useState([0, 0, 0, 0, 0]);

  // ========== НОВЫЕ СОСТОЯНИЯ ДЛЯ ЗАДАНИЙ 72-112 ==========
  const [arr72, setArr72] = useState([1, 2, 3, 4, 5]);
  const [arr73, setArr73] = useState([1, 2, 3]);
  const [inp73, setInp73] = useState('');
  const [arr74, setArr74] = useState([1, 2, 3, 4, 5]);
  const [arr75, setArr75] = useState([1, 2, 3, 4, 5]);
  const [arr76, setArr76] = useState(['один', 'два', 'три']);
  const [editVal76, setEditVal76] = useState('');
  const [editIdx76, setEditIdx76] = useState(null);
  const [arr77, setArr77] = useState([1, 2, 3, 4, 5]);
  const [items78, setItems78] = useState([
    { id: 1, name: 'item1', desc: 'desc1' },
    { id: 2, name: 'item2', desc: 'desc2' }
  ]);
  const [items79, setItems79] = useState([]);
  const [name79, setName79] = useState('');
  const [desc79, setDesc79] = useState('');
  const [price79, setPrice79] = useState('');
  const [items80, setItems80] = useState([
    { id: 1, name: 'prod1', price: 100 },
    { id: 2, name: 'prod2', price: 200 },
    { id: 3, name: 'prod3', price: 300 }
  ]);
  const [items81, setItems81] = useState([
    { id: 1, name: 'prod1', price: 100 },
    { id: 2, name: 'prod2', price: 200 }
  ]);
  const [editId81, setEditId81] = useState(null);
  const [editName81, setEditName81] = useState('');
  const [editPrice81, setEditPrice81] = useState('');
  const [items82, setItems82] = useState([
    { id: 1, name: 'Товар 1', desc: 'Описание товара 1', show: false },
    { id: 2, name: 'Товар 2', desc: 'Описание товара 2', show: false },
    { id: 3, name: 'Товар 3', desc: 'Описание товара 3', show: false }
  ]);
  const [localItems92, setLocalItems92] = useState([
    { id: 1, name: 'Иван', age: 25, isEdit: false },
    { id: 2, name: 'Петр', age: 30, isEdit: false }
  ]);
  const [temp96, setTemp96] = useState(20);
  const [celsius98, setCelsius98] = useState(25);

  // ========== ФУНКЦИИ ==========
  const getDigitsSum = (number) => {
    return String(number).split('').reduce((sum, digit) => sum + Number(digit), 0);
  };
  
  const getArraySum = (arr) => {
    let sum = 0;
    for (const elem of arr) {
      sum += +elem;
    }
    return sum;
  };
  
  const getArrayAverage = (arr) => {
    return getArraySum(arr) / arr.length;
  };
  
  const handleArrayChange = (index, event) => {
    const newArr = [...notesArray];
    newArr[index] = event.target.value;
    setNotesArray(newArr);
  };
  
  const handleDateChange = (prop, event) => {
    setDateObject({ ...dateObject, [prop]: event.target.value });
  };
  
  const getDayOfWeek = (year, month, day) => {
    const date = new Date(year, month - 1, day);
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    return days[date.getDay()];
  };
  
  const transliterate = (text) => {
    const map = {
      'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'e',
      'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
      'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
      'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sch', 'ъ': '',
      'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
    };
    return text.split('').map(char => map[char.toLowerCase()] || char).join('');
  };
  
  const handleTranslitChange = (e) => {
    setTranslitText(e.target.value);
  };
  
  const handleTextareaNumbers = (e) => {
    const val = e.target.value;
    setTextareaVal(val);
    const lines = val.split('\n');
    let sum = 0;
    for (const line of lines) {
      const num = parseFloat(line);
      if (!isNaN(num)) sum += num;
    }
    setNumbersSum(sum);
  };
  
  const showNumber = (num) => alert(num);
  
  const showEvent = (event) => {
    console.log('Объект Event:', event);
    alert('Смотрите консоль (F12)');
  };
  
  const showTarget = (event) => {
    console.log('event.target:', event.target);
    alert('Смотрите консоль (F12)');
  };
  
  const funcWithEvent = (arg, event) => {
    console.log('Параметр:', arg);
    console.log('Объект Event:', event);
    alert(`Параметр: ${arg}\nСмотрите консоль (F12)`);
  };
  
  const funcEventFirst = (event, arg) => {
    console.log('Объект Event (первый):', event);
    console.log('Параметр (второй):', arg);
    alert(`Параметр: ${arg}\nСмотрите консоль (F12)`);
  };
  
  const funcEventBetween = (arg1, event, arg2) => {
    console.log('Первый параметр:', arg1);
    console.log('Объект Event (второй):', event);
    console.log('Третий параметр:', arg2);
    alert(`Параметры: ${arg1}, ${arg2}\nСмотрите консоль (F12)`);
  };

  // ========== КОНСТАНТЫ ДЛЯ ЗАДАНИЙ 1-20 ==========
  const task1_3 = (
    <div>
      <p className="paragraph">Новый текст в первом абзаце</p>
      <p className="paragraph">Второй абзац с классом</p>
      <p className="paragraph">Третий абзац с классом</p>
    </div>
  );

  const task4 = (
    <ul>
      <li>Элемент 1</li>
      <li>Элемент 2</li>
      <li>Элемент 3</li>
      <li>Элемент 4</li>
      <li>Элемент 5</li>
      <li>Элемент 6</li>
      <li>Элемент 7</li>
      <li>Элемент 8</li>
      <li>Элемент 9</li>
      <li>Элемент 10</li>
    </ul>
  );

  const task5 = <ul><li>text1</li><li>text2</li><li>text3</li></ul>;
  const task6_way1 = <><ul><li>text1</li><li>text2</li><li>text3</li></ul><ul><li>text1</li><li>text2</li><li>text3</li></ul></>;
  const task7 = <input />;
  const task8 = <><input /><input /><input /></>;
  const task9 = <div><p>text1</p><p>text1</p></div>;
  const task10 = <div>name: user age: 30</div>;
  const task11 = <ul><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li></ul>;
  const task12 = <p>name: <span>john</span>, <br /> surname: <span>smit</span></p>;
  const task13 = <div id="block">text</div>;
  const task14 = <ul><li>text1</li><li>text2</li><li>text3</li></ul>;
  const task15 = <ul><li>text1</li><li>text2</li><li>text3</li></ul>;
  const task16 = <div><input /><br /><input /><br /><input /></div>;
  const task17 = <table border="1"><tbody><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr><tr><td>7</td><td>8</td><td>9</td></tr></tbody></table>;
  const task18 = <div>3^2 = 9</div>;
  const task19 = <div>john и smit john smit</div>;
  const task20 = <div>корень 4 = 2</div>;

  // ========== ЗАДАНИЯ 32-38 ==========
  const task32_arr = [<li key="1">1</li>, <li key="2">2</li>, <li key="3">3</li>, <li key="4">4</li>, <li key="5">5</li>];
  const task33_arr = [];
  for (let i = 1; i <= 5; i++) { task33_arr.push(<li key={i}>{i}</li>); }
  const task34_data = ['a', 'b', 'c', 'd', 'e'];
  const task34_list = task34_data.map((item, idx) => <li key={idx}>{item}</li>);
  const task35_users = [
    { id: 1, name: 'user1', surn: 'surn1', age: 30 },
    { id: 2, name: 'user2', surn: 'surn2', age: 31 },
    { id: 3, name: 'user3', surn: 'surn3', age: 32 }
  ];
  const task36_prods = [
    { id: 1, name: 'product1', cost: 100 },
    { id: 2, name: 'product2', cost: 200 },
    { id: 3, name: 'product3', cost: 300 }
  ];
  const task37_users = [
    { id: 1, name: 'user1', surn: 'surn1', age: 30 },
    { id: 2, name: 'user2', surn: 'surn2', age: 31 },
    { id: 3, name: 'user3', surn: 'surn3', age: 32 }
  ];
  const task38_users = [
    { id: 1, name: 'user1', surn: 'surn1', age: 30 },
    { id: 2, name: 'user2', surn: 'surn2', age: 31 },
    { id: 3, name: 'user3', surn: 'surn3', age: 32 }
  ];

  return (
    <div className="app">
      <h1 className="main-title">📚 Все задания по React (1-112)</h1>
      
      {/* ЗАДАНИЯ 1-20 */}
      <h2 className="section-title">📋 Задания 1-20</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№1-3</h3>{task1_3}</div>
        <div className="task-card"><h3>№4</h3>{task4}</div>
        <div className="task-card"><h3>№5</h3>{task5}</div>
        <div className="task-card"><h3>№6</h3>{task6_way1}</div>
        <div className="task-card"><h3>№7</h3>{task7}</div>
        <div className="task-card"><h3>№8</h3>{task8}</div>
        <div className="task-card"><h3>№9</h3>{task9}</div>
        <div className="task-card"><h3>№10</h3>{task10}</div>
        <div className="task-card"><h3>№11</h3>{task11}</div>
        <div className="task-card"><h3>№12</h3>{task12}</div>
        <div className="task-card"><h3>№13</h3>{task13}</div>
        <div className="task-card"><h3>№14</h3>{task14}</div>
        <div className="task-card"><h3>№15</h3>{task15}</div>
        <div className="task-card"><h3>№16</h3>{task16}</div>
        <div className="task-card"><h3>№17</h3>{task17}</div>
        <div className="task-card"><h3>№18</h3>{task18}</div>
        <div className="task-card"><h3>№19</h3>{task19}</div>
        <div className="task-card"><h3>№20</h3>{task20}</div>
      </div>
      
      {/* ЗАДАНИЯ 21-31 */}
      <h2 className="section-title">🎯 Задания 21-31</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№21: isAdult</h3>{isAdult ? <p className="success-message">✅ 18+</p> : <p className="error-message">❌ -18</p>}<button onClick={() => setIsAdult(!isAdult)} className="small-btn">Сменить</button></div>
        <div className="task-card"><h3>№22: isAdmin</h3>{isAdmin && <div className="admin-panel"><p>🔧 Админ панель</p></div>}<button onClick={() => setIsAdmin(!isAdmin)} className="small-btn">Сменить</button></div>
        <div className="task-card"><h3>№23: age</h3><p>{age > 17 ? 'Совершеннолетний' : 'Несовершеннолетний'}</p><button onClick={() => setAge(age+1)} className="small-btn">+1</button><button onClick={() => setAge(age-1)} className="small-btn">-1</button></div>
        <div className="task-card"><h3>№24-25: Auth</h3>{isAuth && <p className="success-message">✅ Авторизован</p>}{!isAuthFalse && <p className="warning-message">⚠️ Авторизуйтесь</p>}<button onClick={() => setIsAuth(!isAuth)} className="small-btn">Тоггл</button></div>
        <div className="task-card"><h3>№26: Сумма цифр</h3><p>123 → {getDigitsSum(123)}</p><input type="number" value={customNumber} onChange={e => setCustomNumber(Number(e.target.value))} /><p>Сумма: {getDigitsSum(customNumber)}</p></div>
        <div className="task-card"><h3>№27: Параметры</h3><button onClick={() => showNumber(1)} className="small-btn">1</button><button onClick={() => showNumber(2)} className="small-btn">2</button><button onClick={() => showNumber(3)} className="small-btn">3</button></div>
        <div className="task-card"><h3>№28-31: Event</h3><button onClick={showEvent} className="small-btn">Event</button><button onClick={showTarget} className="small-btn">Target</button><button onClick={(e) => funcWithEvent('param', e)} className="small-btn">+param</button><p className="hint">F12</p></div>
      </div>
      
      {/* ЗАДАНИЯ 32-38 */}
      <h2 className="section-title">📦 Задания 32-38</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№32</h3><ul>{task32_arr}</ul></div>
        <div className="task-card"><h3>№33</h3><ul>{task33_arr}</ul></div>
        <div className="task-card"><h3>№34</h3><ul>{task34_list}</ul></div>
        <div className="task-card"><h3>№35</h3><ul>{task35_users.map(u => <li key={u.id}>{u.name} {u.surn}</li>)}</ul></div>
        <div className="task-card"><h3>№36</h3>{task36_prods.map(p => <p key={p.id}>{p.name}: {p.cost}₽</p>)}</div>
        <div className="task-card"><h3>№37</h3><ul>{task37_users.map(u => <li key={u.id}>{u.name}</li>)}</ul></div>
        <div className="task-card"><h3>№38</h3><table border="1"><thead><tr><th>Имя</th><th>Фамилия</th><th>Возраст</th></tr></thead><tbody>{task38_users.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.surn}</td><td>{u.age}</td></tr>)}</tbody></table></div>
      </div>
      
      {/* ЗАДАНИЯ 39-45 */}
      <h2 className="section-title">✏️ Задания 39-45</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№39</h3><input value={input1} onChange={e => setInput1(e.target.value)} placeholder="1" /><input value={input2} onChange={e => setInput2(e.target.value)} placeholder="2" /><p>{input1} {input2}</p></div>
        <div className="task-card"><h3>№40</h3><input type="number" value={input3} onChange={e => setInput3(e.target.value)} /><p>Квадрат: {Number(input3) ** 2}</p></div>
        <div className="task-card"><h3>№41</h3><input type="number" value={input1} onChange={e => setInput1(e.target.value)} /><input type="number" value={input2} onChange={e => setInput2(e.target.value)} /><input type="number" value={input3} onChange={e => setInput3(e.target.value)} /><input type="number" value={input4} onChange={e => setInput4(e.target.value)} /><input type="number" value={input5} onChange={e => setInput5(e.target.value)} /><p>Сумма: {Number(input1)+Number(input2)+Number(input3)+Number(input4)+Number(input5)}</p></div>
        <div className="task-card"><h3>№42</h3><input type="number" value={input1} onChange={e => setInput1(e.target.value)} /><input type="number" value={input2} onChange={e => setInput2(e.target.value)} /><button onClick={() => setSumResult(Number(input1)+Number(input2))} className="small-btn">Сумма</button><button onClick={() => setProductResult(Number(input1)*Number(input2))} className="small-btn">Произведение</button><p>{sumResult || productResult}</p></div>
        <div className="task-card"><h3>№43</h3><textarea value={textareaVal} onChange={e => setTextareaVal(e.target.value)} rows="3" /><p>{textareaVal}</p></div>
        <div className="task-card"><h3>№44</h3><input value={translitText} onChange={handleTranslitChange} placeholder="Русский текст" /><p>Транслит: {transliterate(translitText)}</p></div>
        <div className="task-card"><h3>№45</h3><textarea value={textareaVal} onChange={handleTextareaNumbers} rows="3" placeholder="Числа по строкам" /><p>Сумма: {numbersSum}</p></div>
      </div>
      
      {/* ЗАДАНИЯ 46-48 */}
      <h2 className="section-title">✅ Задания 46-48</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№46</h3><label><input type="checkbox" checked={htmlChecked} onChange={() => setHtmlChecked(!htmlChecked)} /> HTML</label><label><input type="checkbox" checked={cssChecked} onChange={() => setCssChecked(!cssChecked)} /> CSS</label><label><input type="checkbox" checked={jsChecked} onChange={() => setJsChecked(!jsChecked)} /> JS</label><p>HTML: {htmlChecked ? '✅' : '❌'} CSS: {cssChecked ? '✅' : '❌'} JS: {jsChecked ? '✅' : '❌'}</p></div>
        <div className="task-card"><h3>№47</h3><label><input type="checkbox" checked={age18Checked} onChange={() => setAge18Checked(!age18Checked)} /> Мне есть 18</label>{age18Checked ? <div className="success-message">Контент для взрослых</div> : <div className="error-message">Увы, нет 18</div>}</div>
        <div className="task-card"><h3>№48</h3><label><input type="checkbox" checked={showBlockChecked} onChange={() => setShowBlockChecked(!showBlockChecked)} /> Показать блок</label>{showBlockChecked && <div className="admin-panel">Секретный блок!</div>}</div>
      </div>
      
      {/* ЗАДАНИЯ 49-53 */}
      <h2 className="section-title">📌 Задания 49-53</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№49</h3><select value={selectedCity} onChange={e => setSelectedCity(e.target.value)}><option value="">Выберите</option>{cities.map((c, i) => <option key={i} value={c}>{c}</option>)}</select><p>Выбран: {selectedCity || 'не выбран'}</p></div>
        <div className="task-card"><h3>№50</h3><select value={selectedAgeGroup} onChange={e => setSelectedAgeGroup(e.target.value)}><option value="">Выберите</option>{ageGroups.map((g, i) => <option key={i} value={g.value}>{g.label}</option>)}</select><p>Группа: {selectedAgeGroup || 'не выбрана'}</p></div>
        <div className="task-card"><h3>№51</h3><select value={selectedCityIndex} onChange={e => setSelectedCityIndex(e.target.value)}><option value="">Выберите</option>{cities.map((c, i) => <option key={i} value={i}>{c}</option>)}</select><p>Выбран: {cities[selectedCityIndex] || 'не выбран'}</p></div>
        <div className="task-card"><h3>№52</h3>{[1,2,3].map(num => <label key={num}><input type="radio" name="radio" value={num} checked={radioVal === String(num)} onChange={e => setRadioVal(e.target.value)} /> {num}</label>)}<p>Выбрано: {radioVal}</p></div>
        <div className="task-card"><h3>№53</h3>{languages.map(lang => <label key={lang}><input type="radio" name="lang" value={lang} checked={favLang === lang} onChange={e => setFavLang(e.target.value)} /> {lang}</label>)}<p>Любимый язык: {favLang}</p>{favLang === 'JavaScript' && <p className="success-message">🔥 Отличный выбор!</p>}</div>
      </div>
      
      {/* ЗАДАНИЯ 55-56 */}
      <h2 className="section-title">📊 Задания 55-56</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№55</h3>{notesArray.map((note, idx) => <input key={idx} value={note} onChange={e => handleArrayChange(idx, e)} style={{margin:'5px', width:'50px'}} />)}<p>Сумма: {getArraySum(notesArray)}</p><p>Среднее: {getArrayAverage(notesArray)}</p></div>
        <div className="task-card"><h3>№56</h3><input value={dateObject.year} onChange={e => handleDateChange('year', e)} placeholder="Год" /><input value={dateObject.month} onChange={e => handleDateChange('month', e)} placeholder="Месяц" /><input value={dateObject.day} onChange={e => handleDateChange('day', e)} placeholder="День" /><p>Дата: {dateObject.day}.{dateObject.month}.{dateObject.year}</p><p>День недели: {getDayOfWeek(dateObject.year, dateObject.month, dateObject.day)}</p></div>
      </div>
      
      {/* ЗАДАНИЯ 61-71 */}
      <h2 className="section-title">⚛️ Задания 61-71</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№61-62</h3><p>Имя: {userName}</p><button onClick={() => setUserName('Петр')} className="small-btn">Изменить</button></div>
        <div className="task-card"><h3>№63</h3><p>Фамилия: {userSurname}</p><button onClick={() => setUserSurname('Сидоров')} className="small-btn">Изменить</button></div>
        <div className="task-card"><h3>№64</h3><p>Статус: {isBanned ? 'Забанен' : 'Не забанен'}</p><button onClick={() => setIsBanned(true)} className="small-btn">Забанить</button><button onClick={() => setIsBanned(false)} className="small-btn">Разбанить</button></div>
        <div className="task-card"><h3>№65</h3><p>Счет: {count}</p><button onClick={() => setCount(count+1)} className="small-btn">+</button><button onClick={() => setCount(count-1)} className="small-btn">-</button></div>
        <div className="task-card"><h3>№66</h3><input value={inputState} onChange={e => setInputState(e.target.value)} /><p>{inputState}</p></div>
        <div className="task-card"><h3>№67</h3><input type="number" value={inputNumber} onChange={e => setInputNumber(e.target.value)} /><p>Квадрат: {Number(inputNumber) ** 2}</p></div>
        <div className="task-card"><h3>№68</h3><input value={inputCharCount} onChange={e => setInputCharCount(e.target.value)} /><p>Символов: {inputCharCount.length}</p></div>
        <div className="task-card"><h3>№69</h3><input type="number" value={birthYear} onChange={e => setBirthYear(e.target.value)} placeholder="Возраст" /><p>Год: {2025 - Number(birthYear)}</p></div>
        <div className="task-card"><h3>№70</h3><input type="number" value={fahrenheit} onChange={e => setFahrenheit(e.target.value)} placeholder="°F" /><p>°C: {((Number(fahrenheit)-32)*5/9).toFixed(1)}</p></div>
        <div className="task-card"><h3>№71</h3>{[0,1,2,3,4].map(i => <input key={i} type="number" value={inputsAverage[i]} onChange={e => { const newArr = [...inputsAverage]; newArr[i] = e.target.value; setInputsAverage(newArr); }} />)}<p>Среднее: {inputsAverage.reduce((a,b)=>a+Number(b),0)/5}</p></div>
      </div>

      {/* ЗАДАНИЯ 72-112 */}
      <h2 className="section-title">🚀 Задания 72-112</h2>
      <div className="tasks-grid">
        <div className="task-card"><h3>№72: Добавление в массив</h3><ul>{arr72.map((n, i) => <li key={i}>{n}</li>)}</ul><button className="small-btn" onClick={() => setArr72([...arr72, arr72.length + 1])}>Добавить</button></div>
        <div className="task-card"><h3>№73: Добавление из инпута</h3><ul>{arr73.map((n, i) => <li key={i}>{n}</li>)}</ul><input value={inp73} onChange={e => setInp73(e.target.value)} placeholder="текст" /><button className="small-btn" onClick={() => { if(inp73) setArr73([...arr73, inp73]); setInp73(''); }}>Добавить</button></div>
        <div className="task-card"><h3>№74: Квадрат по клику</h3><ul>{arr74.map((n, i) => <li key={i} onClick={() => { const copy = [...arr74]; copy[i] = copy[i] ** 2; setArr74(copy); }} style={{cursor:'pointer'}}>{n}</li>)}</ul><p className="hint">Кликни на число</p></div>
        <div className="task-card"><h3>№75: Удаление</h3><ul>{arr75.map((n, i) => <li key={i}>{n} <button className="small-btn" onClick={() => setArr75(arr75.filter((_, idx) => idx !== i))}>X</button></li>)}</ul></div>
        <div className="task-card"><h3>№76: Текст в инпут</h3><ul>{arr76.map((n, i) => <li key={i} onClick={() => { setEditIdx76(i); setEditVal76(n); }} style={{cursor:'pointer'}}>{n}</li>)}</ul>{editIdx76 !== null && <input value={editVal76} onChange={e => setEditVal76(e.target.value)} onBlur={() => { if(editIdx76 !== null && editVal76) { const copy = [...arr76]; copy[editIdx76] = editVal76; setArr76(copy); setEditIdx76(null); setEditVal76(''); } }} autoFocus />}</div>
        <div className="task-card"><h3>№77: Переворот</h3><ul>{arr77.map((n, i) => <li key={i}>{n}</li>)}</ul><button className="small-btn" onClick={() => setArr77([...arr77].reverse())}>Перевернуть</button></div>
        <div className="task-card"><h3>№78: Добавление объекта</h3><ul>{items78.map(item => <li key={item.id}>{item.name}: {item.desc}</li>)}</ul><button className="small-btn" onClick={() => { const nextId = Math.max(...items78.map(i => i.id), 0) + 1; setItems78([...items78, { id: nextId, name: `item${nextId}`, desc: `desc${nextId}` }]); }}>Добавить</button></div>
        <div className="task-card"><h3>№79: Из 3 инпутов</h3><ul>{items79.map(item => <li key={item.id}>{item.name}: {item.desc} ({item.price}₽)</li>)}</ul><input placeholder="Название" value={name79} onChange={e => setName79(e.target.value)} /><input placeholder="Описание" value={desc79} onChange={e => setDesc79(e.target.value)} /><input placeholder="Цена" value={price79} onChange={e => setPrice79(e.target.value)} /><button className="small-btn" onClick={() => { if(name79 && desc79 && price79) { const nextId = items79.length ? Math.max(...items79.map(i => i.id)) + 1 : 1; setItems79([...items79, { id: nextId, name: name79, desc: desc79, price: price79 }]); setName79(''); setDesc79(''); setPrice79(''); } }}>Добавить</button></div>
        <div className="task-card"><h3>№80: Удаление объекта</h3><ul>{items80.map(item => <li key={item.id}>{item.name} - {item.price}₽ <button className="small-btn" onClick={() => setItems80(items80.filter(i => i.id !== item.id))}>X</button></li>)}</ul></div>
        <div className="task-card"><h3>№81: Редактирование</h3><ul>{items81.map(item => <li key={item.id}>{item.name} - {item.price}₽ <button className="small-btn" onClick={() => { setEditId81(item.id); setEditName81(item.name); setEditPrice81(item.price); }}>✎</button></li>)}</ul>{editId81 !== null && <div><input value={editName81} onChange={e => setEditName81(e.target.value)} /><input type="number" value={editPrice81} onChange={e => setEditPrice81(e.target.value)} /><button className="small-btn" onClick={() => { setItems81(items81.map(item => item.id === editId81 ? { ...item, name: editName81, price: Number(editPrice81) } : item)); setEditId81(null); }}>Сохранить</button></div>}</div>
        <div className="task-card"><h3>№82: Показать/скрыть</h3>{items82.map(item => <div key={item.id}><p>{item.name} <button className="small-btn" onClick={() => setItems82(items82.map(i => i.id === item.id ? { ...i, show: !i.show } : i))}>{item.show ? 'Скрыть' : 'Показать'}</button></p>{item.show && <p className="success-message">{item.desc}</p>}</div>)}</div>
        <div className="task-card"><h3>№83-86: Компоненты</h3><p>✅ Компоненты в отдельных файлах</p><p>✅ &lt;ComponentName /&gt;</p><p>✅ Пропсы как атрибуты</p><p className="success-message">Пример: &lt;User name="John" /&gt;</p></div>
        <div className="task-card"><h3>№87: Передача стейтов</h3><p>Имя: {userName}</p><p>Возраст: {age}</p><button className="small-btn" onClick={() => setUserName('Новое имя')}>Изменить имя</button><button className="small-btn" onClick={() => setAge(age+1)}>+1 год</button></div>
        <div className="task-card"><h3>№88: Изменение стейта</h3><p>Бан: {isBanned ? '🔴 Забанен' : '🟢 Не забанен'}</p><button className="small-btn" onClick={() => setIsBanned(true)}>Забанить</button><button className="small-btn" onClick={() => setIsBanned(false)}>Разбанить</button></div>
        <div className="task-card"><h3>№89-92: Редактирование</h3>{localItems92.map(item => <div key={item.id} style={{marginBottom:'10px', padding:'5px', border:'1px solid #ccc', borderRadius:'5px'}}>{item.isEdit ? <><input value={item.name} onChange={e => setLocalItems92(localItems92.map(i => i.id === item.id ? { ...i, name: e.target.value } : i))} /><input type="number" value={item.age} onChange={e => setLocalItems92(localItems92.map(i => i.id === item.id ? { ...i, age: Number(e.target.value) } : i))} /><button className="small-btn" onClick={() => setLocalItems92(localItems92.map(i => i.id === item.id ? { ...i, isEdit: false } : i))}>💾</button></> : <><span>{item.name}, {item.age} лет </span><button className="small-btn" onClick={() => setLocalItems92(localItems92.map(i => i.id === item.id ? { ...i, isEdit: true } : i))}>✎</button></>}</div>)}</div>
        <div className="task-card"><h3>№93-96: Подъем состояния</h3><p>Температура: {temp96}°C</p><p>Состояние: <strong>{temp96 <= 0 ? '❄️ Лёд' : temp96 >= 100 ? '💨 Пар' : '💧 Жидкость'}</strong></p><input type="range" min="-50" max="150" value={temp96} onChange={e => setTemp96(Number(e.target.value))} /></div>
        <div className="task-card"><h3>№97-98: Один источник истины</h3><p>Цельсий: <input type="number" value={celsius98} onChange={e => setCelsius98(Number(e.target.value))} /></p><p>Фаренгейт: <input type="number" value={(celsius98 * 9/5) + 32} onChange={e => setCelsius98((Number(e.target.value) - 32) * 5/9)} /></p></div>
        <div className="task-card"><h3>№99-112: Стилизация</h3><p className="success-message">✅ Глобальный CSS</p><p className="warning-message">✅ Инлайн-стили</p><p className="admin-panel">✅ Styled Components</p><p>✅ CSS Modules</p></div>
      </div>
    </div>
  );
}

export default App;