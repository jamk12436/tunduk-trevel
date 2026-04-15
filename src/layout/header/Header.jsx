
import styles from './Header.module.css';
import { RiSearchLine } from "react-icons/ri";
import {Button} from '@mui/material';


const menu = [
    { name: "Каталог",
      link: "/catalog"
    },
    { name: "О компании",
      link: "/about-company"
    },
    { name: "Контакты",
      link: "/contacts"
    },
    { name: "Отзывы",
      link: "/reviews"
     },
     { name: "Блог",
      link: "/blog"
     },
     { name: "Акции",
      link: "/promotions"
     },
     { name: "Помощь",
      link: "/help"
     },
     {name: "Новости",
      link: "/news"
     }
];


const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.header__top}>
                <div className={styles.header__logo}>
                    <img src="./logo.png" alt="Logo" />
                    <div>
                        <h2>TYNDYK Travel</h2>
                        <p>Кыялыныздагы эс алуу</p>
                    </div>
                </div>
                <div className={styles.header__nav}>
                    {menu.map((item, index) => (
                        <a key={index} href={item.link}>{item.name}</a> 
                    ))}
                </div>
                <div className={styles.header__search}>
                    <input type="text" placeholder="Поиск..." />
                    <span><RiSearchLine  size={20}/></span>
                </div>
                <div className={styles.header__order_call}>
                    <Button sx={{
                        borderRadius:'40px',
                        bgcolor:" #2D9CDB",
                        color:"#f2f2f2",
                        textTransform:"none",
                    }} size='large' variant="contained" color="primary">Заказать звонок</Button>
                </div>
                <div className={styles.header__info}>
                    <h2>
                        <a href="tel:+996550218253">+996 550 218 253</a>
                    </h2>
                    <p>Режим работы: 9:00 - 19:00 ежедневно </p>
                </div>
            </div>
        </header>
    );
}   


export default Header;