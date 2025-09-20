import { Button, Card, Input, Rate, Tag } from 'antd';
import { useCoffeeStore } from './model/coffeeStore';
import React from 'react';
import { useUrlStorage } from './helpers/useUrlStorage';

export default function AppCoffeeLists() {
	const { getCoffeeList, coffeeList, addToCart, cart, clearCart, address, setAddress, orderCoffee, setParams, params } = useCoffeeStore();

	React.useEffect(() => {
		getCoffeeList(params);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	useUrlStorage(params!, setParams)

	return (
		<div className="wrapper">
			<Input placeholder='Search' onChange={e => setParams({ text: e.target.value })} value={params?.text} />
			<div style={{ display: 'flex' }}>
				<div className="cardsContainer">
					{coffeeList && coffeeList.map((coffee, idx) => (
						<Card
							key={idx}
							cover={<img src={coffee.image} alt={coffee.name} />}
							actions={[<Button>{coffee.price}</Button>]}
						>
							<Card.Meta title={coffee.name} description={coffee.subTitle} />
							<Tag color='purple' style={{ marginTop: 12 }}>{coffee.type}</Tag>
							<Rate defaultValue={coffee.rating} allowHalf disabled style={{ marginTop: 12 }} />
						</Card>
					))}
				</div>
			</div>
		</div>
	)
}