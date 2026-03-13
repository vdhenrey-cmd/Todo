import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task } from '../types';

interface Props {
  item: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ item, onToggle, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <TouchableOpacity 
        style={styles.content} 
        onPress={() => onToggle(item.id)} 
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, item.completed && styles.checked]}>
          {item.completed && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={[styles.text, item.completed && styles.done]}>
          {item.title}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBox}>
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 228, 225, 0.9)', // light pink card
    borderRadius: 18,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#FF69B4', // hot pink shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    flex: 1,
  },
  checkbox: { 
    width: 26, 
    height: 26, 
    borderRadius: 8, 
    borderWidth: 2, 
    borderColor: '#FF69B4', // hot pink border
    marginRight: 15, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  checked: { 
    backgroundColor: '#FF1493', // deep pink when checked
    borderColor: '#FF1493' 
  },
  checkMark: { 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 14 
  },
  text: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#880E4F' // dark pink text
  },
  done: { 
    textDecorationLine: 'line-through', 
    color: '#FFB6C1' // lighter pink for completed tasks
  },
  deleteBox: { 
    paddingHorizontal: 20, 
    justifyContent: 'center',
    alignItems: 'center'
  },
  deleteText: { 
    color: '#FF1493', // bright pink delete button
    fontSize: 18, 
    fontWeight: 'bold' 
  },
});