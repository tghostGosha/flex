import styles from './page.module.scss';
import ShopBanner from "@/components/shopBanner/ShopBanner";
import ShopMain from "@/components/mainSection/MainSection";

export default function Home() {
	return (
		<div className={styles.page}>

			<main className={styles.main}>
				<ShopBanner/>
				<ShopMain/>
			</main>
		</div>
	);
}
