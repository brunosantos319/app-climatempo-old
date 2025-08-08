/**
 * @author Adilson Ferreira <adilson@climatempo.com.br>
 * @flow
 */
import messaging from '@react-native-firebase/messaging';

class Subscriber {
  /**
   * Connect to specific topic
   * @function connect
   * @param {string} topic - Topic's name
   * returns {void}
   */
  static connect(topic: string): void {
    messaging().subscribeToTopic(topic);
  }

  /**
   * Disconnect to specific topic
   * @function disconnect
   * @param {string} topic - Topic's name
   * returns {void}
   */
  static disconnect(topic: string): void {
    messaging().unsubscribeFromTopic(topic);
  }

  /**
   * Synchronize a list of topics
   * @function formatTopic
   * returns {void}
   * @param topics
   */
  static syncTopics(topics: any): void {
    for (const key in topics) {
      Subscriber.connect(Subscriber.formatTopic(topics[key]));
    }
  }

  /**
   * Format topic's name
   * @function formatTopic
   * @param {object} topic - Topic's object
   * returns {string}
   */
  static formatTopic(topic: any): string {
    return `BR_${topic.type}_${topic.region}_${topic.uf}_${topic.localeId}`;
  }
}

export default Subscriber;
