
# Speed Control of BLDC Motor Drive for EV Applications

## Project Overview

This project demonstrates the basic working and speed control of a Brushless DC (BLDC) Motor used in Electric Vehicles (EVs).

The simulation is developed using HTML, CSS, and JavaScript. It provides an interactive 2D visualization of motor rotation and speed control.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- 2D Animation

## Features

1. 2D BLDC motor animation.
2. Adjustable reference speed from 0 to 5000 RPM.
3. Motor Start and Stop controls.
4. Real-time actual speed display.
5. PWM duty-cycle indication.
6. Speed error calculation.
7. EV drive system block diagram.

## System Block Diagram

Battery → Controller → Inverter → BLDC Motor

## Installation and Execution

1. Download or copy all project files.
2. Keep `index.html` alongside the `css/` and `js/` folders.
3. Open index.html using any modern web browser.
4. Adjust the reference speed using the slider.
5. Click START MOTOR to begin the simulation.
6. Observe the actual speed and PWM duty cycle.
7. Click STOP MOTOR to stop the motor.

## Working Principle

The user selects a reference speed using the speed slider.

The JavaScript program calculates the difference between reference speed and actual speed.

A simplified motor response model updates the actual speed gradually.

The motor animation rotates according to the simulated speed.

## Applications

- Electric Vehicles
- Electric Scooters
- E-bikes
- Industrial Automation
- Robotics

## Developer

Project: Speed Control of BLDC Motor Drive for EV Applications

Project Type: Virtual Laboratory Simulation

## Note

This project uses a simplified educational mathematical model. It does not represent a complete physical three-phase BLDC motor controller.
