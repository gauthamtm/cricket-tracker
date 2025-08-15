# 🏏 Ball-by-Ball Scoring Guide

## 🎯 Overview
The CrickTracker now includes a comprehensive ball-by-ball scoring microapp that allows real-time match scoring with detailed commentary and statistics tracking.

## 🎯 New Player Management Features

### Player Selection (Step 4)
- **Two ways to add players**:
  1. **Manual Entry**: Create custom players with details
  2. **Player Pool**: Select from pre-existing cricket stars
- **Player Details**:
  - Name and role (Batsman, Bowler, All-rounder, Wicket-keeper)
  - Age (optional)
  - Cricket statistics (batting, bowling, fielding)
- **Smart Features**:
  - Color-coded roles for easy identification
  - Prevents duplicate player selection
  - Minimum 1 player per team required
  - Shows comprehensive player stats

### Pre-loaded Player Pool
The app includes famous cricket players:
- **Batsmen**: Virat Kohli, Rohit Sharma, KL Rahul
- **Bowlers**: Jasprit Bumrah, Mohammed Shami
- **All-rounders**: Hardik Pandya, Ravindra Jadeja
- **Wicket-keepers**: MS Dhoni, KL Rahul
- Each with realistic career statistics

## 🚀 How to Use

### 1. Starting a New Match
1. Navigate to the home page (http://localhost:3000)
2. Click "Start New Match" or go to "New Match" in the navigation
3. Follow the 4-step setup process:
   - **Step 1**: Select match format (5-over, T20, ODI, Test)
   - **Step 2**: Enter venue details
   - **Step 3**: Enter team names
   - **Step 4**: Select players for both teams (new feature!)
4. Click "Create Match" to proceed to the scoring interface

### 2. Ball-by-Ball Scoring Interface

#### Left Panel - Main Scoring Area
- **Score Display**: Shows current team score, wickets, and overs
- **Player Selection**: Choose current striker and bowler
- **Scoring Buttons**: Quick selection for common outcomes
  - **Runs**: 0 (Dot), 1, 2, 3, 4 (Four), 6 (Six)
  - **Extras**: Wide, No Ball, Bye, Leg Bye
  - **Wicket**: For dismissals
- **Manual Run Input**: Override runs if needed
- **Wicket Details**: Appears when wicket is selected
  - Dismissal type (Bowled, Caught, LBW, Run Out, etc.)
  - Fielder involvement for catches/run-outs
- **Commentary Box**: Add ball-by-ball commentary
- **Submit Ball**: Record the ball with all details

#### Right Panel - Match Information
- **Current Over**: Visual representation of balls in current over
- **Current Partnership**: Batting statistics for current pair
- **Recent Overs**: Summary of previous overs
- **Match Controls**: Options to start new match or end current match

## 🎨 Features

### Visual Ball Tracking
- **Color-coded dots** represent different ball outcomes:
  - Gray: Dot ball
  - Green: Four
  - Orange: Six
  - Red: Wicket
  - Purple: Wide/No Ball
  - Blue: Other runs

### Smart Features
- **Strike rotation**: Automatically switches striker for odd runs
- **Over completion**: Starts new over after 6 legal deliveries
- **Running totals**: Real-time updates of score, wickets, and overs
- **Required run rate**: Calculates chase requirements (future feature)

### Data Tracking
- Complete ball-by-ball record
- Individual player statistics
- Over-by-over breakdown
- Commentary for each delivery

## 🎯 Match Formats Supported

### Current (MVP)
- **5-Over Matches**: 30 balls per innings, perfect for quick games

### Planned
- **T20**: 120 balls per innings
- **ODI**: 300 balls per innings  
- **Test**: Unlimited overs with innings structure

## 🔧 Technical Features

### State Management
- Zustand store manages all match data
- Real-time updates across components
- Persistent match state during scoring

### Component Architecture
- Modular scoring components
- Reusable UI elements
- Responsive design for all devices

### Data Structure
Each ball records:
- Over and ball number
- Bowler and batsman details
- Runs scored and extras
- Wicket information (if applicable)
- Commentary text
- Outcome classification

## 🎮 Usage Example

### Sample Scoring Flow
1. **Setup**: Team A vs Team B, 5-over match
2. **Toss**: Team A bats first
3. **Ball 1**: Dot ball - "Good length delivery, defended"
4. **Ball 2**: 4 runs - "Short ball, pulled to boundary"
5. **Ball 3**: Wicket - "Caught behind, excellent delivery"
6. **Continue**: Score each ball with commentary

### Navigation Flow
```
Home → Match Setup → Player Selection → Ball-by-Ball Scoring → Match Summary
  ↓         ↓              ↓                ↓                    ↓
Landing   4-step        Choose          Live scoring         Final results
 page     wizard        players         interface            and statistics
```

## 🚀 Getting Started

1. **Start the app**: `npm start` (from match-tracker directory)
2. **Open browser**: http://localhost:3000
3. **Create match**: Follow setup wizard
4. **Start scoring**: Use ball-by-ball interface
5. **View summary**: Complete match analysis

## 🎯 Key Benefits

- **Real-time scoring** with instant visual feedback
- **Comprehensive data** capture for analysis
- **Professional interface** suitable for all skill levels
- **Responsive design** works on mobile and desktop
- **Extensible architecture** ready for advanced features

## 🔮 Coming Soon

- **Player management** integration
- **Advanced statistics** and analytics
- **Match export** functionality
- **Historical data** tracking
- **Multi-format** support
- **Team management** features

The ball-by-ball scoring interface provides everything needed to track a complete cricket match with professional-level detail and ease of use!
