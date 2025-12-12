---
sidebar_position: 2
---

# Chapter 1.2: Creating Packages with rclpy

In the previous section, we wrote a simple Python script for a ROS 2 node. However, to create a scalable and maintainable robotics project, we need to organize our code into **packages**. A ROS 2 package is simply a directory with a specific structure and a `package.xml` file that contains metadata about the package. This structure allows ROS 2's build tools to automatically find, build, and install your code.

In this section, we'll focus on `colcon`, the standard build tool for ROS 2, and `launch` files, which allow us to run multiple nodes at once.

## Step 1: Creating a ROS 2 Workspace

Before we create a package, we need a **workspace**. A workspace is a directory where you store and build your ROS 2 packages.

First, create a new directory for your workspace and a `src` subdirectory inside it. The `src` directory is where you will put your package source code.

```bash
mkdir -p ros2_ws/src
cd ros2_ws
```

This `ros2_ws` directory is your workspace. All `colcon` commands should typically be run from the root of this directory.

## Step 2: Creating a Python Package

ROS 2 provides a command-line tool to quickly create a new package with the correct structure. Navigate into your workspace's `src` directory and run the following command:

```bash
cd src
ros2 pkg create --build-type ament_python my_first_package --dependencies rclpy std_msgs
```

Let's break down this command:
- `ros2 pkg create`: The command to create a new package.
- `--build-type ament_python`: This tells ROS 2 that we are creating a Python package. For C++, you would use `ament_cmake`.
- `my_first_package`: The name of our new package.
- `--dependencies rclpy std_msgs`: This automatically adds the necessary dependencies to our `package.xml` and `setup.py` files. Our node will depend on the `rclpy` library and the `std_msgs` package for the `String` message type.

This will generate a new directory named `my_first_package` with the following important files:
- `package.xml`: Contains metadata like the package name, version, author, and dependencies.
- `setup.py`: The build script for a Python package. It specifies how to install the package and where to find its executable scripts.
- `resource/my_first_package`: A marker file to identify the package.

## Step 3: Adding Your Node and Configuring the Build

Now, let's add the publisher node from the previous section to our package.

1.  Inside the `my_first_package/my_first_package` directory, create a new file named `publisher_node.py` and paste the code from the previous section into it.

2.  Next, we need to tell the build system about our new executable script. Open the `setup.py` file and add an `entry_points` definition to the `console_scripts` section.

```python
# setup.py

from setuptools import find_packages, setup

package_name = 'my_first_package'

setup(
    # ... other settings
    entry_points={
        'console_scripts': [
            'talker = my_first_package.publisher_node:main',
        ],
    },
)
```

This `entry_points` section creates a link so that when you run `ros2 run my_first_package talker`, it will execute the `main` function in your `publisher_node.py` script.

## Step 4: Building the Workspace with `colcon`

Now that our package is set up, we can build it. Navigate back to the root of your workspace (`ros2_ws`) and run the `colcon build` command.

```bash
cd ~/ros2_ws
colcon build
```

`colcon` will search the `src` directory for packages and build them. If the build is successful, it will create three new directories in your workspace:
- `build/`: Contains intermediate build files.
- `install/`: Contains the installed files of your package, including the executables you defined.
- `log/`: Contains log files from the build process.

## Step 5: Sourcing the Environment and Running the Node

Before you can run your new node, you need to **source** the workspace's setup file. This adds your package's installed files to your shell's environment, allowing ROS 2 to find them.

```bash
source install/setup.bash
```

:::tip Automate Sourcing
You can add `source ~/ros2_ws/install/setup.bash` to the end of your `~/.bashrc` file to automatically source your workspace every time you open a new terminal.
:::

Now, you can finally run your node!

```bash
ros2 run my_first_package talker
```

You should see the familiar "Publishing: Hello World..." messages printing to your console. This confirms that you have successfully created, built, and executed your first ROS 2 Python package. In the next section, we'll explore how to define the structure of a humanoid robot.