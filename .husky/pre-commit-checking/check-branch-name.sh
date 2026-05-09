#!/bin/bash

CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)

PATTERN="^(feature|bugfix|refactor|doc|chore|release|hotfix)\/((MDCR-[0-9]+)|(NO_JIRA))\/([a-z0-9]+(-[a-z0-9]+)*)$"

if ! [[ "$CURRENT_BRANCH" =~ $PATTERN ]]; then
    echo -e "\eError: Branch name '$CURRENT_BRANCH' does not match the required pattern.\e"
    echo -e "\ePlease use command <git branch -m new-branch-name>\e"
    echo -e "\eand set a valid branch name in the format: <type>/<task-number>/<task-description>.\e"
    echo -e "\eYour can see the rule in CONTRIBUTION.md file in section <Branch naming>\e"
    exit 1
fi

exit 0
