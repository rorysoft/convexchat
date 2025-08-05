import { api } from '@/convex/_generated/api';
import { useMutation } from 'convex/react';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
	KeyboardAvoidingView,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
} from 'react-native';

const Page = () => {
	const [name, setName] = useState('');
	const [desc, setDesc] = useState('');
	const [icon, setIcon] = useState('');
	const router = useRouter();
	const createGroup = useMutation(api.groups.createGroup);

	const onCreateGroup = async () => {
		await createGroup({ name, description: desc, icon_url: icon });
		router.back();
	};

	return (
		<KeyboardAvoidingView style={styles.container}>
			<Text>Name</Text>
			<TextInput
				style={styles.textInput}
				onChangeText={setName}
				value={name}
			></TextInput>
			<Text>Description</Text>
			<TextInput
				style={styles.textInput}
				onChangeText={setDesc}
				value={desc}
			></TextInput>
			<Text>Icon</Text>
			<TextInput
				style={styles.textInput}
				onChangeText={setIcon}
				value={icon}
			></TextInput>

			<TouchableOpacity
				style={styles.button}
				onPress={onCreateGroup}
			>
				<Text style={styles.buttonText}>Create Group</Text>
			</TouchableOpacity>
		</KeyboardAvoidingView>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 10,
		backgroundColor: '#F8F5EA',
	},
	label: {
		marginVertical: 10,
	},
	textInput: {
		borderWidth: 1,
		borderColor: 'gray',
		borderRadius: 5,
		paddingHorizontal: 10,
		minHeight: 40,
		backgroundColor: '#fff',
	},
	buttonText: {
		color: 'white',
		fontWeight: 'bold',
		textAlign: 'center',
		fontSize: 16,
	},
	button: {
		backgroundColor: '#EEA217',
		paddingVertical: 10,
		borderRadius: 5,
		marginVertical: 10,
		justifyContent: 'center',
		alignItems: 'center',
	},
});

export default Page;
