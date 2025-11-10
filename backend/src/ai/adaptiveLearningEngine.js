/**
 * Adaptive Learning Engine
 *
 * This module implements the core adaptive learning algorithms that personalize
 * the learning experience for each student based on their performance, learning
 * style, and cognitive profile.
 */

const tf = require('@tensorflow/tfjs-node');

class AdaptiveLearningEngine {
  constructor() {
    this.model = null;
    this.isInitialized = false;
  }

  /**
   * Initialize the adaptive learning model
   */
  async initialize() {
    // In production, load pre-trained model
    // For now, create a simple neural network for demonstration
    this.model = this.createDifficultyModel();
    this.isInitialized = true;
  }

  /**
   * Create a neural network model for difficulty adjustment
   */
  createDifficultyModel() {
    const model = tf.sequential({
      layers: [
        tf.layers.dense({ inputShape: [10], units: 64, activation: 'relu' }),
        tf.layers.dropout({ rate: 0.2 }),
        tf.layers.dense({ units: 32, activation: 'relu' }),
        tf.layers.dense({ units: 1, activation: 'sigmoid' })
      ]
    });

    model.compile({
      optimizer: tf.train.adam(0.001),
      loss: 'binaryCrossentropy',
      metrics: ['accuracy']
    });

    return model;
  }

  /**
   * Calculate optimal difficulty for next problem
   *
   * @param {Object} studentProfile - Student's learning profile
   * @param {Object} recentPerformance - Recent attempt history
   * @param {String} conceptId - Target concept ID
   * @returns {Number} Optimal difficulty (1-10)
   */
  async calculateOptimalDifficulty(studentProfile, recentPerformance, conceptId) {
    const {
      currentMasteryLevel = 0.5,
      optimalDifficulty = 0.75,
      persistenceScore = 0.7,
      confidenceTrend = 'stable'
    } = studentProfile;

    const {
      recentAccuracy = 0.5,
      averageTimePerProblem = 60,
      hintsUsedRatio = 0.3,
      attemptCount = 1
    } = recentPerformance;

    // Calculate flow state indicators
    const skillLevel = this.estimateSkillLevel(currentMasteryLevel, recentAccuracy, attemptCount);
    const challengeLevel = this.calculateChallengeLevel(optimalDifficulty);

    // Adjust for flow state (optimal challenge-skill balance)
    let difficulty;
    const flowRatio = challengeLevel / (skillLevel + 0.1); // Avoid division by zero

    if (flowRatio < 0.8) {
      // Too easy - increase difficulty
      difficulty = Math.min(10, challengeLevel + 1.5);
    } else if (flowRatio > 1.2) {
      // Too hard - decrease difficulty
      difficulty = Math.max(1, challengeLevel - 1.5);
    } else {
      // In flow state - maintain or slightly increase
      difficulty = challengeLevel + 0.2;
    }

    // Adjust based on confidence trend
    if (confidenceTrend === 'decreasing') {
      difficulty = Math.max(1, difficulty - 1);
    } else if (confidenceTrend === 'increasing' && recentAccuracy > 0.8) {
      difficulty = Math.min(10, difficulty + 0.5);
    }

    // Adjust for hints usage (high hints = too difficult)
    if (hintsUsedRatio > 0.5) {
      difficulty = Math.max(1, difficulty - 0.5);
    }

    return Math.round(difficulty * 10) / 10; // Round to 1 decimal
  }

  /**
   * Estimate current skill level for a concept
   */
  estimateSkillLevel(masteryLevel, recentAccuracy, attemptCount) {
    // Weighted combination of mastery and recent performance
    const masteryWeight = Math.min(1, attemptCount / 10); // More attempts = trust mastery more
    const recentWeight = 1 - masteryWeight;

    return (masteryLevel * masteryWeight + recentAccuracy * recentWeight) * 10;
  }

  /**
   * Calculate appropriate challenge level
   */
  calculateChallengeLevel(optimalDifficulty) {
    return optimalDifficulty * 10; // Scale from 0-1 to 0-10
  }

  /**
   * Recommend next concept to learn
   *
   * @param {Object} studentProfile - Student's learning profile
   * @param {Array} conceptMastery - Array of concept mastery records
   * @param {Array} availableConcepts - All concepts in curriculum
   * @returns {Object} Recommended concept with confidence score
   */
  async recommendNextConcept(studentProfile, conceptMastery, availableConcepts) {
    const recommendations = [];

    for (const concept of availableConcepts) {
      const score = this.calculateConceptRecommendationScore(
        concept,
        conceptMastery,
        studentProfile
      );

      recommendations.push({
        conceptId: concept.id,
        conceptName: concept.name,
        score,
        reasoning: this.generateRecommendationReasoning(concept, score, conceptMastery)
      });
    }

    // Sort by score and return top recommendation
    recommendations.sort((a, b) => b.score - a.score);

    return {
      recommended: recommendations[0],
      alternatives: recommendations.slice(1, 4), // Top 3 alternatives
      confidence: recommendations[0].score
    };
  }

  /**
   * Calculate recommendation score for a concept
   */
  calculateConceptRecommendationScore(concept, conceptMastery, studentProfile) {
    let score = 0;

    // Find mastery level for this concept
    const mastery = conceptMastery.find(m => m.conceptId === concept.id);
    const masteryLevel = mastery ? mastery.masteryLevel : 0;

    // Factor 1: Readiness (prerequisites met)
    const prerequisitesMet = this.checkPrerequisites(concept, conceptMastery);
    if (!prerequisitesMet) return 0; // Can't recommend if prerequisites not met

    score += 30; // Base score for being ready

    // Factor 2: Optimal difficulty (ZPD - Zone of Proximal Development)
    const difficultyMatch = 1 - Math.abs(concept.difficulty / 10 - studentProfile.optimalDifficulty);
    score += difficultyMatch * 30;

    // Factor 3: Current mastery (prefer partially learned > unstarted > mastered)
    if (masteryLevel === 0) {
      score += 15; // Unstarted
    } else if (masteryLevel < 0.8) {
      score += 25; // Partially learned - optimal!
    } else {
      score += 5; // Already mastered - only for review
    }

    // Factor 4: Time since last attempt (spaced repetition)
    if (mastery && mastery.lastAttempted) {
      const daysSince = (Date.now() - new Date(mastery.lastAttempted)) / (1000 * 60 * 60 * 24);
      const spacingBonus = Math.min(15, daysSince * 2); // Max 15 points
      score += spacingBonus;
    }

    // Factor 5: Grade level appropriateness
    const gradeLevelMatch = concept.gradeLevel === studentProfile.gradeLevel ? 10 : 0;
    score += gradeLevelMatch;

    return score;
  }

  /**
   * Check if prerequisites for a concept are met
   */
  checkPrerequisites(concept, conceptMastery) {
    if (!concept.prerequisiteConcepts || concept.prerequisiteConcepts.length === 0) {
      return true; // No prerequisites
    }

    const MASTERY_THRESHOLD = 0.7;

    return concept.prerequisiteConcepts.every(prereqId => {
      const mastery = conceptMastery.find(m => m.conceptId === prereqId);
      return mastery && mastery.masteryLevel >= MASTERY_THRESHOLD;
    });
  }

  /**
   * Generate human-readable reasoning for recommendation
   */
  generateRecommendationReasoning(concept, score, conceptMastery) {
    const mastery = conceptMastery.find(m => m.conceptId === concept.id);
    const masteryLevel = mastery ? mastery.masteryLevel : 0;

    if (masteryLevel === 0) {
      return `New concept that you're ready to learn! Prerequisites mastered.`;
    } else if (masteryLevel < 0.5) {
      return `Let's continue building on this concept. You've made good progress!`;
    } else if (masteryLevel < 0.8) {
      return `You're close to mastering this! Let's finish strong.`;
    } else {
      return `Great for review and maintaining your skills.`;
    }
  }

  /**
   * Update student's learning profile based on new attempt data
   *
   * @param {Object} studentProfile - Current learning profile
   * @param {Object} attemptData - Data from recent problem attempt
   * @returns {Object} Updated profile metrics
   */
  updateLearningProfile(studentProfile, attemptData) {
    const updates = {};

    // Update confidence trend
    if (attemptData.isCorrect) {
      updates.recentSuccesses = (studentProfile.recentSuccesses || 0) + 1;
      if (updates.recentSuccesses >= 5) {
        updates.confidenceTrend = 'increasing';
      }
    } else {
      updates.recentSuccesses = 0;
      updates.recentFailures = (studentProfile.recentFailures || 0) + 1;
      if (updates.recentFailures >= 3) {
        updates.confidenceTrend = 'decreasing';
      }
    }

    // Update persistence score
    if (attemptData.attemptNumber > 1 && attemptData.isCorrect) {
      // Student persisted and succeeded!
      const currentPersistence = studentProfile.persistenceScore || 0.5;
      updates.persistenceScore = Math.min(1, currentPersistence + 0.05);
    }

    // Update help-seeking behavior
    if (attemptData.hintsUsed > 0) {
      const helpRatio = attemptData.hintsUsed / 3; // Assume max 3 hints
      if (helpRatio > 0.8) {
        updates.helpSeekingBehavior = 'excessive';
      } else if (helpRatio > 0.2) {
        updates.helpSeekingBehavior = 'appropriate';
      } else {
        updates.helpSeekingBehavior = 'reluctant';
      }
    }

    // Update optimal difficulty based on performance
    if (attemptData.isCorrect && attemptData.timeTaken < 30 && attemptData.hintsUsed === 0) {
      // Too easy - increase optimal difficulty
      updates.optimalDifficulty = Math.min(1, (studentProfile.optimalDifficulty || 0.75) + 0.02);
    } else if (!attemptData.isCorrect && attemptData.hintsUsed > 2) {
      // Too hard - decrease optimal difficulty
      updates.optimalDifficulty = Math.max(0.5, (studentProfile.optimalDifficulty || 0.75) - 0.02);
    }

    return updates;
  }

  /**
   * Calculate mastery level for a concept based on attempt history
   *
   * Uses Item Response Theory (IRT) inspired approach
   *
   * @param {Array} attempts - Historical attempts for this concept
   * @returns {Number} Mastery level (0-1)
   */
  calculateMasteryLevel(attempts) {
    if (!attempts || attempts.length === 0) return 0;

    const RECENCY_WEIGHT = 0.4;
    const ACCURACY_WEIGHT = 0.3;
    const CONSISTENCY_WEIGHT = 0.2;
    const DIFFICULTY_WEIGHT = 0.1;

    // Recent performance (last 10 attempts)
    const recentAttempts = attempts.slice(-10);
    const recentAccuracy = recentAttempts.filter(a => a.isCorrect).length / recentAttempts.length;
    const recencyScore = recentAccuracy;

    // Overall accuracy
    const overallAccuracy = attempts.filter(a => a.isCorrect).length / attempts.length;
    const accuracyScore = overallAccuracy;

    // Consistency (less variation = more consistent)
    const consistencyScore = this.calculateConsistency(recentAttempts);

    // Difficulty progression (are they handling harder problems?)
    const difficultyScore = this.calculateDifficultyProgression(attempts);

    // Weighted combination
    const mastery = (
      recencyScore * RECENCY_WEIGHT +
      accuracyScore * ACCURACY_WEIGHT +
      consistencyScore * CONSISTENCY_WEIGHT +
      difficultyScore * DIFFICULTY_WEIGHT
    );

    // Additional rules
    const lastFiveAttempts = attempts.slice(-5);
    const lastFiveCorrect = lastFiveAttempts.filter(a => a.isCorrect).length;

    // If last 5 attempts all correct at high difficulty, boost to mastery
    if (lastFiveCorrect === 5 && this.averageDifficulty(lastFiveAttempts) >= 7) {
      return Math.min(1, mastery + 0.1);
    }

    // If recent performance declining, cap mastery
    if (recentAccuracy < 0.6 && overallAccuracy > 0.8) {
      return Math.min(0.7, mastery);
    }

    return Math.round(mastery * 100) / 100; // Round to 2 decimals
  }

  /**
   * Calculate consistency score (0-1)
   */
  calculateConsistency(attempts) {
    if (attempts.length < 3) return 0.5; // Not enough data

    const correctPattern = attempts.map(a => a.isCorrect ? 1 : 0);
    let changes = 0;

    for (let i = 1; i < correctPattern.length; i++) {
      if (correctPattern[i] !== correctPattern[i - 1]) {
        changes++;
      }
    }

    // Fewer changes = more consistent
    const changeRatio = changes / (correctPattern.length - 1);
    return 1 - changeRatio;
  }

  /**
   * Calculate difficulty progression score
   */
  calculateDifficultyProgression(attempts) {
    if (attempts.length < 5) return 0.5;

    const first5 = attempts.slice(0, 5);
    const last5 = attempts.slice(-5);

    const avgDiffFirst = this.averageDifficulty(first5);
    const avgDiffLast = this.averageDifficulty(last5);

    // Score based on ability to handle increasing difficulty
    const progression = (avgDiffLast - avgDiffFirst) / 10; // Normalize
    return Math.max(0, Math.min(1, 0.5 + progression));
  }

  /**
   * Calculate average difficulty of attempts
   */
  averageDifficulty(attempts) {
    if (!attempts || attempts.length === 0) return 5;
    const sum = attempts.reduce((acc, a) => acc + (a.difficulty || 5), 0);
    return sum / attempts.length;
  }

  /**
   * Detect if student is in flow state
   *
   * @param {Object} sessionData - Current session data
   * @returns {Object} Flow state analysis
   */
  detectFlowState(sessionData) {
    const {
      timeOnTask,
      problemsAttempted,
      accuracyRate,
      averageResponseTime,
      hintsUsed,
      retryRate
    } = sessionData;

    let flowScore = 0;
    const indicators = [];

    // Indicator 1: Sustained engagement (time without breaks)
    if (timeOnTask > 600 && timeOnTask < 2400) { // 10-40 minutes
      flowScore += 20;
      indicators.push('sustained_engagement');
    }

    // Indicator 2: Optimal accuracy (70-85% - challenging but achievable)
    if (accuracyRate >= 0.70 && accuracyRate <= 0.85) {
      flowScore += 25;
      indicators.push('optimal_challenge');
    }

    // Indicator 3: Consistent pacing (not too fast, not too slow)
    if (averageResponseTime >= 20 && averageResponseTime <= 90) {
      flowScore += 20;
      indicators.push('appropriate_pacing');
    }

    // Indicator 4: Low hints usage (not too easy, not too hard)
    const hintsRatio = hintsUsed / (problemsAttempted * 3); // Assume 3 hints per problem
    if (hintsRatio >= 0.1 && hintsRatio <= 0.4) {
      flowScore += 15;
      indicators.push('appropriate_support');
    }

    // Indicator 5: Moderate retry rate (willing to persist)
    if (retryRate >= 0.2 && retryRate <= 0.5) {
      flowScore += 20;
      indicators.push('healthy_persistence');
    }

    const inFlowState = flowScore >= 60;

    return {
      inFlowState,
      flowScore,
      indicators,
      recommendation: this.getFlowRecommendation(flowScore, indicators)
    };
  }

  /**
   * Get recommendation based on flow state
   */
  getFlowRecommendation(flowScore, indicators) {
    if (flowScore >= 80) {
      return 'Student is in optimal flow state! Continue with current difficulty.';
    } else if (flowScore >= 60) {
      return 'Student is engaged. Minor adjustments may enhance experience.';
    } else if (flowScore < 40) {
      if (!indicators.includes('optimal_challenge')) {
        return 'Adjust difficulty - current level may be too easy or too hard.';
      } else if (!indicators.includes('sustained_engagement')) {
        return 'Student may need a break or a change of activity type.';
      } else {
        return 'Consider varying problem types or adding game elements.';
      }
    }
    return 'Continue monitoring engagement.';
  }
}

// Singleton instance
const adaptiveLearningEngine = new AdaptiveLearningEngine();

module.exports = adaptiveLearningEngine;
