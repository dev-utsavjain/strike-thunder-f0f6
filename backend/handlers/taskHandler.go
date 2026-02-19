package handlers

import (
	"backend/db"
	"backend/models"
	"backend/utils"
	"net/http"
	"strconv"
)

func DeleteTask(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	parsedID, err := strconv.ParseInt(id, 10, 64)
	if err != nil {
		utils.SendError(w, "Invalid task ID", http.StatusBadRequest)
		return
	}

	if err := db.DB.Delete(&models.Task{}, parsedID).Error; err != nil {
		utils.SendError(w, "Failed to delete task", http.StatusInternalServerError)
		return
	}
	utils.SendSuccess(w, nil)
}
