package com.it.rmu.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.it.rmu.entity.BookingEntity;

@Repository
public interface BookingRepository extends JpaRepository<BookingEntity, Integer>{

	@Query("select t from BookingEntity t where t.userId = ?1")
	List<BookingEntity> findByUserId(Integer userId);

	@Modifying(clearAutomatically = true)
	@Query("delete from BookingEntity t where t.id = ?1")
	void deleteByBookingId(Integer bookingId);
}
