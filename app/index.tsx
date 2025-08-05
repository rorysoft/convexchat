import { useQuery } from 'convex/react';
import { Link } from 'expo-router';
import React from 'react';
import {
	Image,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { api } from '../convex/_generated/api';

const Page = () => {
	const groups = useQuery(api.groups.get) || [];

	return (
		<View style={styles.container}>
			<ScrollView>
				{groups.map((group) => (
					<Link
						href={{
							pathname: '/(chat)/[chatid]',
							params: { chatid: group._id },
						}}
						key={group._id.toString()}
						asChild
					>
						<TouchableOpacity style={styles.group}>
							<Image
								source={{ uri: group.icon_url }}
								style={{ width: 50, height: 50 }}
							/>
							<View style={{ flex: 1 }}>
								<Text>{group.name}</Text>
								<Text style={{ color: 'gray' }}>{group.description}</Text>
							</View>
						</TouchableOpacity>
					</Link>
				))}
			</ScrollView>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 10,
		backgroundColor: '#F8F5EA',
	},
	group: {
		flexDirection: 'row',
		gap: 10,
		alignItems: 'center',
		backgroundColor: 'white',
		padding: 10,
		borderRadius: 10,
		marginBottom: 10,
		shadowColor: '#000',
		elevation: 3,
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.22,
		shadowRadius: 2.22,
	},
});

export default Page;
