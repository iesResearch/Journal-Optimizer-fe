#!/bin/bash

# nr build 後把 dist.7z 傳到 server /home/ubuntu/frontend
# 然後在 server 上執行這個腳本 ./deploy.sh 
# deploy.sh 傳到 server 要 chmod +x deploy.sh 後才能執行

# Step 1: Rename 'jo' to date-based directory name if 'jo' exists
if [ -d "jo" ]; then
    echo "jo exists, renaming..."
    # Get current date string
    DATE=$(date +%Y%m%d)
    echo "Current date: $DATE"

    # Determine unique directory name
    BASE_DIR="jo_$DATE"
    DIR_NAME="$BASE_DIR"
    COUNT=2  # Start count from 2

    echo "Initial DIR_NAME: $DIR_NAME"

    while [ -d "$DIR_NAME" ]; do
        echo "Directory $DIR_NAME exists. Incrementing count."
        DIR_NAME="${BASE_DIR}_$COUNT"
        echo "New DIR_NAME: $DIR_NAME"
        COUNT=$((COUNT + 1))
    done

    echo "Final DIR_NAME: $DIR_NAME"

    mv jo "$DIR_NAME"
    echo "Renamed 'jo' to '$DIR_NAME'"
else
    echo "'jo' directory does not exist. Skipping rename."
fi

# Step 2: Extract 'dist.7z' if it exists
if [ -f "dist.7z" ]; then
    7z x dist.7z
    echo "Extracted 'dist.7z'"
    
    # Rename dist folder to jo
    if [ -d "dist" ]; then
        mv dist jo
        echo "Renamed 'dist' folder to 'jo'"
    else
        echo "'dist' folder not found after extraction"
    fi
else
    echo "'dist.7z' file does not exist. Skipping extraction."
fi

# Step 3: Change permissions recursively if 'jo' exists
if [ -d "jo" ]; then
    chmod -R 755 jo
    echo "Changed permissions for 'jo'"
else
    echo "'jo' directory does not exist. Skipping chmod."
fi