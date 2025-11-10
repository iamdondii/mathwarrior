/**
 * Math Kingdom Game - Grades 1-2
 *
 * A kingdom management game where students use addition, subtraction,
 * and basic arithmetic to build and maintain their kingdom.
 */

import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import './MathKingdom.css';

// Game configuration
const GAME_CONFIG = {
  type: Phaser.AUTO,
  parent: 'math-kingdom-container',
  width: 1280,
  height: 720,
  backgroundColor: '#87CEEB',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

class MathKingdomScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MathKingdomScene' });

    this.gameState = {
      gold: 100,
      food: 50,
      citizens: 10,
      buildings: [],
      currentLevel: 1,
      problemsSolved: 0,
      xpEarned: 0
    };

    this.problemQueue = [];
    this.currentProblem = null;
    this.isShowingProblem = false;
  }

  preload() {
    // In production, load actual assets
    // For prototype, we'll use shapes and text
    this.load.image('grass', this.createGrassTexture());
    this.load.image('castle', this.createCastleTexture());
    this.load.image('house', this.createHouseTexture());
    this.load.image('farm', this.createFarmTexture());
    this.load.image('citizen', this.createCitizenTexture());
  }

  create() {
    // Create background
    this.createBackground();

    // Create UI
    this.createUI();

    // Create kingdom area
    this.createKingdomArea();

    // Create building menu
    this.createBuildingMenu();

    // Initialize problem system
    this.initializeProblemSystem();

    // Start with a welcome problem
    this.showNextProblem();
  }

  update(time, delta) {
    // Game loop logic
    this.updateResources(delta);
    this.updateCitizens(delta);
  }

  createGrassTexture() {
    const graphics = this.add.graphics();
    graphics.fillStyle(0x90EE90, 1);
    graphics.fillRect(0, 0, 64, 64);
    graphics.generateTexture('grass', 64, 64);
    graphics.destroy();
    return 'grass';
  }

  createCastleTexture() {
    const graphics = this.add.graphics();
    graphics.fillStyle(0x8B4513, 1);
    graphics.fillRect(0, 20, 100, 80);
    graphics.fillStyle(0xFF0000, 1);
    graphics.fillTriangle(0, 20, 50, 0, 100, 20);
    graphics.generateTexture('castle', 100, 100);
    graphics.destroy();
    return 'castle';
  }

  createHouseTexture() {
    const graphics = this.add.graphics();
    graphics.fillStyle(0xDEB887, 1);
    graphics.fillRect(0, 20, 60, 40);
    graphics.fillStyle(0x8B0000, 1);
    graphics.fillTriangle(0, 20, 30, 0, 60, 20);
    graphics.generateTexture('house', 60, 60);
    graphics.destroy();
    return 'house';
  }

  createFarmTexture() {
    const graphics = this.add.graphics();
    graphics.fillStyle(0xA52A2A, 1);
    graphics.fillRect(0, 10, 50, 50);
    graphics.fillStyle(0xFFFF00, 1);
    graphics.fillCircle(25, 30, 8);
    graphics.generateTexture('farm', 50, 60);
    graphics.destroy();
    return 'farm';
  }

  createCitizenTexture() {
    const graphics = this.add.graphics();
    graphics.fillStyle(0xFFDBAC, 1);
    graphics.fillCircle(15, 10, 8);
    graphics.fillStyle(0x4169E1, 1);
    graphics.fillRect(10, 18, 10, 15);
    graphics.generateTexture('citizen', 30, 35);
    graphics.destroy();
    return 'citizen';
  }

  createBackground() {
    // Tile grass background
    for (let y = 0; y < this.game.config.height; y += 64) {
      for (let x = 0; x < this.game.config.width; x += 64) {
        this.add.image(x, y, 'grass').setOrigin(0, 0);
      }
    }
  }

  createUI() {
    // Resource display panel
    const uiPanel = this.add.rectangle(640, 30, 1200, 50, 0x000000, 0.7);

    this.goldText = this.add.text(50, 20, '🪙 Gold: 100', {
      fontSize: '24px',
      fill: '#FFD700',
      fontFamily: 'Arial'
    });

    this.foodText = this.add.text(250, 20, '🌾 Food: 50', {
      fontSize: '24px',
      fill: '#FFA500',
      fontFamily: 'Arial'
    });

    this.citizenText = this.add.text(450, 20, '👥 Citizens: 10', {
      fontSize: '24px',
      fill: '#FFFFFF',
      fontFamily: 'Arial'
    });

    this.levelText = this.add.text(1100, 20, 'Level 1', {
      fontSize: '24px',
      fill: '#00FF00',
      fontFamily: 'Arial'
    });

    this.xpText = this.add.text(700, 20, '⭐ XP: 0', {
      fontSize: '24px',
      fill: '#FFFF00',
      fontFamily: 'Arial'
    });
  }

  createKingdomArea() {
    // Place initial castle
    const castle = this.add.image(640, 400, 'castle');
    castle.setScale(2);

    // Add some initial citizens
    for (let i = 0; i < 3; i++) {
      const x = 600 + Math.random() * 80;
      const y = 500 + Math.random() * 50;
      const citizen = this.add.image(x, y, 'citizen');
      citizen.setInteractive();

      // Make citizens wander
      this.tweens.add({
        targets: citizen,
        x: x + (Math.random() - 0.5) * 100,
        duration: 3000,
        yoyo: true,
        repeat: -1
      });
    }
  }

  createBuildingMenu() {
    const menuY = 650;
    const buttonWidth = 120;
    const buttonHeight = 50;

    // House button
    const houseButton = this.add.rectangle(200, menuY, buttonWidth, buttonHeight, 0x8B4513);
    houseButton.setInteractive();
    houseButton.setStrokeStyle(2, 0xFFFFFF);

    const houseText = this.add.text(200, menuY, '🏠 House\n💰 50', {
      fontSize: '16px',
      fill: '#FFFFFF',
      align: 'center',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    houseButton.on('pointerdown', () => this.attemptBuildBuilding('house', 50));
    houseButton.on('pointerover', () => houseButton.setFillStyle(0xA0522D));
    houseButton.on('pointerout', () => houseButton.setFillStyle(0x8B4513));

    // Farm button
    const farmButton = this.add.rectangle(350, menuY, buttonWidth, buttonHeight, 0x228B22);
    farmButton.setInteractive();
    farmButton.setStrokeStyle(2, 0xFFFFFF);

    const farmText = this.add.text(350, menuY, '🌾 Farm\n💰 75', {
      fontSize: '16px',
      fill: '#FFFFFF',
      align: 'center',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    farmButton.on('pointerdown', () => this.attemptBuildBuilding('farm', 75));
    farmButton.on('pointerover', () => farmButton.setFillStyle(0x32CD32));
    farmButton.on('pointerout', () => farmButton.setFillStyle(0x228B22));

    // Quest button (trigger math problems)
    const questButton = this.add.rectangle(1000, menuY, buttonWidth, buttonHeight, 0x4169E1);
    questButton.setInteractive();
    questButton.setStrokeStyle(2, 0xFFD700);

    const questText = this.add.text(1000, menuY, '⚔️ Quest\n(Math!)', {
      fontSize: '16px',
      fill: '#FFFFFF',
      align: 'center',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    questButton.on('pointerdown', () => this.showNextProblem());
    questButton.on('pointerover', () => questButton.setFillStyle(0x6495ED));
    questButton.on('pointerout', () => questButton.setFillStyle(0x4169E1));
  }

  attemptBuildBuilding(type, cost) {
    if (this.gameState.gold >= cost) {
      // Create a math problem to unlock building
      this.createBuildingProblem(type, cost);
    } else {
      this.showMessage('Not enough gold! Complete quests to earn more.', 0xFF0000);
    }
  }

  createBuildingProblem(buildingType, cost) {
    const problem = this.generateMathProblem('addition', 2);
    problem.reward = {
      type: 'building',
      buildingType: buildingType,
      cost: cost
    };
    this.showProblem(problem);
  }

  initializeProblemSystem() {
    // Generate initial problem queue
    this.problemQueue = [
      this.generateMathProblem('addition', 1),
      this.generateMathProblem('subtraction', 1),
      this.generateMathProblem('addition', 2),
      this.generateMathProblem('subtraction', 2),
      this.generateMathProblem('mixed', 2)
    ];
  }

  generateMathProblem(type, difficulty) {
    const maxNumber = difficulty * 10;
    let num1, num2, operation, correctAnswer, question;

    if (type === 'addition' || (type === 'mixed' && Math.random() > 0.5)) {
      num1 = Math.floor(Math.random() * maxNumber) + 1;
      num2 = Math.floor(Math.random() * maxNumber) + 1;
      operation = '+';
      correctAnswer = num1 + num2;

      // Context-based question
      const contexts = [
        `Your kingdom has ${num1} gold coins. You earn ${num2} more from taxes. How much gold do you have now?`,
        `${num1} citizens live in houses and ${num2} live in farms. How many citizens total?`,
        `You harvested ${num1} wheat and ${num2} corn. How much food total?`
      ];
      question = contexts[Math.floor(Math.random() * contexts.length)];

    } else {
      num1 = Math.floor(Math.random() * maxNumber) + maxNumber;
      num2 = Math.floor(Math.random() * num1) + 1;
      operation = '-';
      correctAnswer = num1 - num2;

      const contexts = [
        `You have ${num1} gold coins. You spend ${num2} on a new building. How much gold is left?`,
        `${num1} citizens lived in your kingdom. ${num2} moved away. How many remain?`,
        `You had ${num1} food. Your citizens ate ${num2}. How much food is left?`
      ];
      question = contexts[Math.floor(Math.random() * contexts.length)];
    }

    // Generate wrong answers
    const wrongAnswers = new Set();
    while (wrongAnswers.size < 3) {
      const offset = Math.floor(Math.random() * 10) - 5;
      const wrongAnswer = correctAnswer + offset;
      if (wrongAnswer !== correctAnswer && wrongAnswer > 0) {
        wrongAnswers.add(wrongAnswer);
      }
    }

    const allAnswers = [correctAnswer, ...Array.from(wrongAnswers)];
    // Shuffle answers
    for (let i = allAnswers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
    }

    return {
      question,
      equation: `${num1} ${operation} ${num2}`,
      correctAnswer,
      answers: allAnswers,
      difficulty,
      type,
      xpReward: difficulty * 10,
      goldReward: difficulty * 20
    };
  }

  showNextProblem() {
    if (this.isShowingProblem) return;

    if (this.problemQueue.length === 0) {
      // Generate more problems
      const difficulty = Math.min(5, Math.floor(this.gameState.problemsSolved / 5) + 1);
      for (let i = 0; i < 5; i++) {
        this.problemQueue.push(this.generateMathProblem('mixed', difficulty));
      }
    }

    const problem = this.problemQueue.shift();
    this.showProblem(problem);
  }

  showProblem(problem) {
    this.isShowingProblem = true;
    this.currentProblem = problem;

    // Create modal background
    const modalBg = this.add.rectangle(640, 360, 800, 500, 0x000000, 0.9);
    modalBg.setDepth(100);

    // Problem container
    const container = this.add.container(640, 360);
    container.setDepth(101);

    // Title
    const title = this.add.text(0, -200, '🎯 Math Challenge!', {
      fontSize: '36px',
      fill: '#FFD700',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Question text
    const questionText = this.add.text(0, -120, problem.question, {
      fontSize: '20px',
      fill: '#FFFFFF',
      fontFamily: 'Arial',
      wordWrap: { width: 700 },
      align: 'center'
    }).setOrigin(0.5);

    // Equation
    const equationText = this.add.text(0, -40, problem.equation + ' = ?', {
      fontSize: '48px',
      fill: '#00FF00',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Answer buttons
    const answerButtons = [];
    const buttonWidth = 150;
    const buttonHeight = 60;
    const startX = -240;
    const spacing = 160;

    problem.answers.forEach((answer, index) => {
      const x = startX + (index * spacing);
      const y = 80;

      const button = this.add.rectangle(x, y, buttonWidth, buttonHeight, 0x4169E1);
      button.setInteractive();
      button.setStrokeStyle(3, 0xFFFFFF);

      const answerText = this.add.text(x, y, answer.toString(), {
        fontSize: '32px',
        fill: '#FFFFFF',
        fontFamily: 'Arial',
        fontStyle: 'bold'
      }).setOrigin(0.5);

      button.on('pointerdown', () => {
        this.checkAnswer(answer, problem, container, modalBg);
      });

      button.on('pointerover', () => button.setFillStyle(0x6495ED));
      button.on('pointerout', () => button.setFillStyle(0x4169E1));

      answerButtons.push(button, answerText);
    });

    // Add hint button
    const hintButton = this.add.rectangle(0, 180, 200, 50, 0xFFA500);
    hintButton.setInteractive();
    hintButton.setStrokeStyle(2, 0xFFFFFF);

    const hintText = this.add.text(0, 180, '💡 Hint', {
      fontSize: '24px',
      fill: '#FFFFFF',
      fontFamily: 'Arial'
    }).setOrigin(0.5);

    hintButton.on('pointerdown', () => {
      this.showHint(problem, container);
    });

    // Add all to container
    container.add([title, questionText, equationText, ...answerButtons, hintButton, hintText]);

    // Store references for cleanup
    this.currentProblemUI = { container, modalBg };
  }

  showHint(problem, container) {
    // Remove existing hint if any
    if (this.currentHint) {
      this.currentHint.destroy();
    }

    let hintText = '';
    if (problem.type === 'addition') {
      hintText = `Try counting up from ${problem.equation.split('+')[0].trim()}!`;
    } else {
      hintText = `Try counting down from ${problem.equation.split('-')[0].trim()}!`;
    }

    this.currentHint = this.add.text(0, 130, hintText, {
      fontSize: '18px',
      fill: '#FFFF00',
      fontFamily: 'Arial',
      fontStyle: 'italic'
    }).setOrigin(0.5);

    container.add(this.currentHint);
  }

  checkAnswer(selectedAnswer, problem, container, modalBg) {
    const isCorrect = selectedAnswer === problem.correctAnswer;

    if (isCorrect) {
      // Correct answer!
      this.handleCorrectAnswer(problem, container, modalBg);
    } else {
      // Wrong answer
      this.handleWrongAnswer(problem, container);
    }
  }

  handleCorrectAnswer(problem, container, modalBg) {
    // Show celebration
    const celebration = this.add.text(0, 0, '✨ CORRECT! ✨', {
      fontSize: '48px',
      fill: '#00FF00',
      fontFamily: 'Arial',
      fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(102);

    // Update resources
    this.gameState.gold += problem.goldReward || 20;
    this.gameState.xpEarned += problem.xpReward || 10;
    this.gameState.problemsSolved++;

    // Check for level up
    if (this.gameState.xpEarned >= this.gameState.currentLevel * 100) {
      this.gameState.currentLevel++;
      this.showMessage(`🎉 Level Up! Now Level ${this.gameState.currentLevel}`, 0xFFD700);
    }

    this.updateUI();

    // Handle special rewards
    if (problem.reward && problem.reward.type === 'building') {
      this.buildBuilding(problem.reward.buildingType, problem.reward.cost);
    }

    // Cleanup after delay
    this.time.delayedCall(1500, () => {
      celebration.destroy();
      container.destroy();
      modalBg.destroy();
      this.isShowingProblem = false;
    });
  }

  handleWrongAnswer(problem, container) {
    // Show encouragement
    const feedback = this.add.text(0, -10, '❌ Try again! You can do it!', {
      fontSize: '24px',
      fill: '#FF6347',
      fontFamily: 'Arial'
    }).setOrigin(0.5).setDepth(102);

    container.add(feedback);

    // Shake effect
    this.tweens.add({
      targets: container,
      x: container.x - 10,
      duration: 50,
      yoyo: true,
      repeat: 3
    });

    // Remove feedback after delay
    this.time.delayedCall(2000, () => {
      feedback.destroy();
    });
  }

  buildBuilding(type, cost) {
    this.gameState.gold -= cost;

    // Place building in kingdom
    const x = 300 + Math.random() * 700;
    const y = 400 + Math.random() * 150;

    const building = this.add.image(x, y, type);
    building.setScale(1.5);

    this.gameState.buildings.push({ type, x, y });

    // Update based on building type
    if (type === 'house') {
      this.gameState.citizens += 5;
      this.showMessage('🏠 House built! +5 citizens', 0x00FF00);
    } else if (type === 'farm') {
      this.gameState.food += 20;
      this.showMessage('🌾 Farm built! +20 food', 0x00FF00);
    }

    this.updateUI();
  }

  updateUI() {
    this.goldText.setText(`🪙 Gold: ${this.gameState.gold}`);
    this.foodText.setText(`🌾 Food: ${this.gameState.food}`);
    this.citizenText.setText(`👥 Citizens: ${this.gameState.citizens}`);
    this.levelText.setText(`Level ${this.gameState.currentLevel}`);
    this.xpText.setText(`⭐ XP: ${this.gameState.xpEarned}`);
  }

  updateResources(delta) {
    // Passive resource generation (simplified)
    // In real game, this would be more complex
  }

  updateCitizens(delta) {
    // Citizens consume food, produce gold, etc.
  }

  showMessage(text, color) {
    const message = this.add.text(640, 100, text, {
      fontSize: '28px',
      fill: '#' + color.toString(16).padStart(6, '0'),
      fontFamily: 'Arial',
      fontStyle: 'bold',
      backgroundColor: '#000000',
      padding: { x: 20, y: 10 }
    }).setOrigin(0.5).setDepth(200);

    this.tweens.add({
      targets: message,
      y: 50,
      alpha: 0,
      duration: 2000,
      onComplete: () => message.destroy()
    });
  }
}

// React Component
const MathKingdom = ({ studentId, onProgress, onComplete }) => {
  const gameRef = useRef(null);
  const [gameInstance, setGameInstance] = useState(null);

  useEffect(() => {
    if (gameRef.current && !gameInstance) {
      const config = {
        ...GAME_CONFIG,
        scene: [MathKingdomScene],
        parent: gameRef.current
      };

      const game = new Phaser.Game(config);
      setGameInstance(game);

      // Report progress periodically
      const progressInterval = setInterval(() => {
        if (game.scene.scenes[0]) {
          const scene = game.scene.scenes[0];
          if (onProgress && scene.gameState) {
            onProgress({
              problemsSolved: scene.gameState.problemsSolved,
              xpEarned: scene.gameState.xpEarned,
              level: scene.gameState.currentLevel
            });
          }
        }
      }, 5000);

      return () => {
        clearInterval(progressInterval);
        game.destroy(true);
      };
    }
  }, [gameRef, gameInstance, onProgress]);

  return (
    <div className="math-kingdom-wrapper">
      <div className="game-header">
        <h1>Math Kingdom</h1>
        <p>Build your kingdom by solving math problems!</p>
      </div>
      <div
        ref={gameRef}
        id="math-kingdom-container"
        className="game-container"
      />
      <div className="game-footer">
        <p>💡 Tip: Complete quests to earn gold and XP!</p>
      </div>
    </div>
  );
};

export default MathKingdom;
