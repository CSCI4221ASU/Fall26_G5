import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';

export default function HomeScreen() {
  const [sessions, setSessions] = useState([
    { name: 'Algebra practice', hours: 1.5 },
    { name: 'Chapter review', hours: 2 },
  ]);

  const [showLog, setShowLog] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [name, setName] = useState('');
  const [hours, setHours] = useState('');
  const [error, setError] = useState('');

  const target = 5;
  const total = sessions.reduce(
    (sum, session) => sum + session.hours, 0
  );
  const percent = Math.min(
    Math.round((total / target) * 100), 100
  );
  const remaining = Math.max(target - total, 0);

  function addSession() {
    const duration = Number(hours);

    if (!name.trim() || !Number.isFinite(duration) || duration <= 0) {
      setError('Enter a session name and valid hours.');
      return;
    }

    setSessions([
      { name: name.trim(), hours: duration },
      ...sessions,
    ]);

    setName('');
    setHours('');
    setError('');
    setShowLog(false);
  }

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.header}>
          Study Habit Tracker
        </Text>

        <Text style={styles.subtitle}>
          Goal Progress
        </Text>

        <Text style={styles.subject}>
          Mathematics
        </Text>

        <Text style={styles.muted}>
          Deadline: October 18, 2026
        </Text>

        <View style={styles.card}>
          <Text style={styles.status}>
            {percent === 100
              ? '✓ Goal Completed'
              : 'Study Goal In Progress'}
          </Text>

          <View style={styles.circle}>
            {Array.from({ length: 60 }, (_, i) => {
              const angle =
                (i / 60) * Math.PI * 2 - Math.PI / 2;

              return (
                <View
                  key={i}
                  style={{
                    position: 'absolute',
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    left: 90 + 84 * Math.cos(angle) - 5,
                    top: 90 + 84 * Math.sin(angle) - 5,
                    backgroundColor:
                      i < percent * 0.6
                        ? '#159BC5'
                        : '#D5E8EF',
                  }}
                />
              );
            })}

            <Text style={styles.number}>
              {Number(total.toFixed(2))}
            </Text>

            <Text style={styles.muted}>
              of {target} hours
            </Text>
          </View>

          <Text style={styles.progressText}>
            {percent}% complete
          </Text>

          <Text style={styles.muted}>
            {Number(remaining.toFixed(2))} hours to go
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.section}>
            Recent Sessions
          </Text>

          <TouchableOpacity
            onPress={() => setShowAll(!showAll)}
          >
            <Text style={styles.link}>
              {showAll ? 'Show Less' : 'View All'}
            </Text>
          </TouchableOpacity>
        </View>

        {(showAll ? sessions : sessions.slice(0, 2))
          .map((session, index) => (
            <View key={index} style={styles.session}>
              <Text style={styles.sessionName}>
                {session.name}
              </Text>

              <Text style={styles.link}>
                {session.hours} hrs
              </Text>
            </View>
          ))}

        {showAll && (
          <Text style={styles.muted}>
            Total sessions: {sessions.length}
          </Text>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => setShowLog(true)}
        >
          <Text style={styles.buttonText}>
            + Log Study Session
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Group 5 | Kye’Marrion Thomas
        </Text>

        <Modal
          visible={showLog}
          transparent
          animationType="slide"
          onRequestClose={() => setShowLog(false)}
        >
          <View style={styles.overlay}>
            <View style={styles.modal}>
              <Text style={styles.section}>
                Log Study Session
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Session name"
                placeholderTextColor="#718096"
                value={name}
                onChangeText={setName}
              />

              <TextInput
                style={styles.input}
                placeholder="Hours studied"
                placeholderTextColor="#718096"
                keyboardType="decimal-pad"
                value={hours}
                onChangeText={setHours}
              />

              {!!error && (
                <Text style={{ color: 'red' }}>
                  {error}
                </Text>
              )}

              <TouchableOpacity
                style={styles.button}
                onPress={addSession}
              >
                <Text style={styles.buttonText}>
                  Save Session
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowLog(false);
                  setError('');
                }}
              >
                <Text style={styles.cancel}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F9FC',
  },
  container: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    padding: 24,
    paddingTop: 40,
  },
  header: {
    fontSize: 15,
    fontWeight: '600',
    color: '#159BC5',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#243B53',
    marginBottom: 24,
  },
  subject: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#243B53',
  },
  muted: {
    fontSize: 14,
    color: '#718096',
    marginVertical: 5,
  },
  card: {
    backgroundColor: '#EAF4F9',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginVertical: 24,
  },
  status: {
    color: '#1685A5',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  circle: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  number: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#243B53',
  },
  progressText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#159BC5',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  section: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#243B53',
  },
  link: {
    color: '#1685A5',
    fontWeight: '600',
  },
  session: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sessionName: {
    color: '#243B53',
    fontSize: 15,
    flex: 1,
    marginRight: 10,
  },
  button: {
    backgroundColor: '#159BC5',
    padding: 17,
    borderRadius: 12,
    marginTop: 18,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    textAlign: 'center',
    color: '#718096',
    marginTop: 25,
    fontSize: 12,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modal: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E0',
    borderRadius: 10,
    padding: 14,
    marginTop: 15,
    color: '#243B53',
    backgroundColor: '#FFFFFF',
  },
  cancel: {
    textAlign: 'center',
    color: '#718096',
    marginTop: 18,
    fontWeight: '600',
  },
});
